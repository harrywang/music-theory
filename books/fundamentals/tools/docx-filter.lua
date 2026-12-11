-- Pandoc Lua filter used by tools/convert.py to turn the Word file into clean Markdown.
--   * images: drop width/height so pandoc writes plain ![alt](src)
--   * transcript tables (first cell is a timestamp): become "**[mm:ss]** text" paragraphs
--   * underline: dropped (kept as plain text)

local function is_time(s)
  return s:match('^%s*%d?%d:%d%d%s*$') ~= nil
end

-- Display widths from the Word file (inches -> CSS px at 96 dpi), written to a JSON sidecar
-- (env IMAGE_SIZES) so the site can show each figure at the size the book uses.
local sizes = {}
function Image(img)
  local w = img.attributes.width
  if w then
    local n, unit = w:match('^([%d.]+)(%a*)$')
    n = tonumber(n)
    if n then
      local px = unit == 'in' and n * 96 or unit == 'cm' and n * 96 / 2.54 or n
      sizes[img.src:match('[^/]+$')] = math.floor(px + 0.5)
    end
  end
  img.attributes = {}
  img.classes = {}
  return img
end

function Underline(u)
  return u.content
end

local function rows_of(tbl)
  local rows = {}
  for _, r in ipairs(tbl.head.rows) do table.insert(rows, r) end
  for _, body in ipairs(tbl.bodies) do
    for _, r in ipairs(body.head) do table.insert(rows, r) end
    for _, r in ipairs(body.body) do table.insert(rows, r) end
  end
  for _, r in ipairs(tbl.foot.rows) do table.insert(rows, r) end
  return rows
end

-- A real (non-transcript) table: flatten every cell to one line so it can be a Markdown pipe table.
local function flatten_cell(cell)
  local inl = pandoc.List()
  local function add(blocks)
    for _, b in ipairs(blocks) do
      if b.t == 'Para' or b.t == 'Plain' then
        if #inl > 0 then inl:insert(pandoc.Space()) end
        inl:extend(b.content)
      elseif b.t == 'BlockQuote' or b.t == 'Div' then
        add(b.content)
      elseif b.t == 'BulletList' or b.t == 'OrderedList' then
        for _, item in ipairs(b.content) do add(item) end
      end
    end
  end
  add(cell.contents)
  -- line breaks inside a cell become spaces
  inl = inl:map(function(x) if x.t == 'LineBreak' or x.t == 'SoftBreak' then return pandoc.Space() end return x end)
  cell.contents = { pandoc.Plain(inl) }
  return cell
end

-- Paragraphs of a cell (blockquotes unwrapped), skipping empty ones.
local function paras(cell)
  local out = {}
  local function add(blocks)
    for _, b in ipairs(blocks) do
      if b.t == 'Para' or b.t == 'Plain' then
        if pandoc.utils.stringify(b):match('%S') then table.insert(out, b) end
      elseif b.t == 'BlockQuote' or b.t == 'Div' then add(b.content) end
    end
  end
  add(cell.contents)
  return out
end

-- A row whose cells all hold the same number (>1) of paragraphs is really several rows.
local function split_rows(rows)
  local out = {}
  for _, r in ipairs(rows) do
    local n = nil
    local ok = #r.cells > 1
    for _, c in ipairs(r.cells) do
      local k = #paras(c)
      if n == nil then n = k elseif n ~= k then ok = false end
    end
    if ok and n and n > 1 then
      for i = 1, n do
        local nr = r:clone()
        for j, c in ipairs(nr.cells) do c.contents = { paras(r.cells[j])[i] } end
        table.insert(out, nr)
      end
    else
      table.insert(out, r)
    end
  end
  return out
end

function simplify(tbl)
  for i, spec in ipairs(tbl.colspecs) do tbl.colspecs[i] = { spec[1], nil } end
  for _, body in ipairs(tbl.bodies) do body.body = split_rows(body.body) end
  local function fix(rows) for _, r in ipairs(rows) do for j, c in ipairs(r.cells) do r.cells[j] = flatten_cell(c) end end end
  fix(tbl.head.rows)
  for _, body in ipairs(tbl.bodies) do fix(body.head); fix(body.body) end
  fix(tbl.foot.rows)
  return tbl
end

function Table(tbl)
  local rows = rows_of(tbl)
  if #rows == 0 or #rows[1].cells < 2 then return nil end
  local first = pandoc.utils.stringify(rows[1].cells[1].contents)
  if not is_time(first) then return simplify(tbl) end
  local out = {}
  for _, r in ipairs(rows) do
    local stamp = pandoc.utils.stringify(r.cells[1].contents):gsub('^%s+', ''):gsub('%s+$', '')
    local blocks = {}
    for i = 2, #r.cells do
      for _, b in ipairs(r.cells[i].contents) do table.insert(blocks, b) end
    end
    local prefixed = false
    for _, b in ipairs(blocks) do
      if not prefixed and (b.t == 'Para' or b.t == 'Plain') then
        local inl = pandoc.List({ pandoc.Strong({ pandoc.Str('[' .. stamp .. ']') }), pandoc.Space() })
        inl:extend(b.content)
        table.insert(out, pandoc.Para(inl))
        prefixed = true
      elseif b.t == 'Plain' then
        table.insert(out, pandoc.Para(b.content))
      else
        table.insert(out, b)
      end
    end
    if not prefixed and stamp ~= '' then
      table.insert(out, pandoc.Para({ pandoc.Strong({ pandoc.Str('[' .. stamp .. ']') }) }))
    end
  end
  return out
end

-- "**tonic note **of" -> "**tonic note** of": move edge spaces outside emphasis.
local function trim_edges(el)
  local c = el.content
  local before, after = false, false
  while #c > 0 and (c[1].t == 'Space' or c[1].t == 'SoftBreak') do c:remove(1); before = true end
  while #c > 0 and (c[#c].t == 'Space' or c[#c].t == 'SoftBreak') do c:remove(#c); after = true end
  if #c == 0 then
    if before or after then return pandoc.Space() end
    return {}
  end
  el.content = c
  local out = pandoc.List()
  if before then out:insert(pandoc.Space()) end
  out:insert(el)
  if after then out:insert(pandoc.Space()) end
  return out
end
Strong = trim_edges
Emph = trim_edges

-- Non-breaking spaces from Word become ordinary spaces (so emphasis edges can be trimmed).
local function split_nbsp(s)
  if not s.text:find('\u{a0}') then return nil end
  local out = pandoc.List()
  local text = s.text:gsub('\u{a0}', ' ')
  local first = true
  for word in (text .. ' '):gmatch('(.-) ') do
    if not first then out:insert(pandoc.Space()) end
    if word ~= '' then out:insert(pandoc.Str(word)) end
    first = false
  end
  return out
end

local function write_sizes(doc)
  local path = os.getenv('IMAGE_SIZES')
  if path then
    local f = io.open(path, 'w')
    f:write(pandoc.json.encode(sizes))
    f:close()
  end
  return doc
end

return {
  { Str = split_nbsp },
  { Image = Image, Underline = Underline, Table = Table, Strong = trim_edges, Emph = trim_edges },
  { Pandoc = write_sizes },
}
