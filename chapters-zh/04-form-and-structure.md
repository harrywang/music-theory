# 1.3 · 曲式与结构

无论是演奏者还是理论研究者，最基本的本领之一就是能辨认出音乐构成中的曲式结构。要真正做到从视觉和听觉上辨认出一部作品中曲式的各个部分，学习乐理的学生必须会运用旋律、和声和节奏这三大基本要素——说白了，就是本书剩下的全部内容。作曲家会把节奏和旋律当作标记，用来勾勒出音乐的不同段落。这样演奏者就能知道，在音乐上恰当的地方何时该停下或停顿。

好消息是：我们学习的第一种、也是最简单的曲式结构叫作**二部曲式**（BINARY），它的意思正如字面所示，就是由两部分组成的东西。音乐中出现二部曲式结构时，我们把第一部分称为“A”，第二部分称为“B”。两部分结构均衡，在音乐上分量相同，形成对称；这种对称对于听者在短期和长期内获得收束感都很重要。

研究一下下面的例子。这里展示的是一段分为两部分的短旋律。方括号标出了两个长度均等的音乐句子，也就是乐句。请注意这两行在图形上彼此看起来是什么样子。即使不看节奏或记谱，也可以通过比较音的走向和数量，发现整个结构两部分之间基本的对称关系。

## 二部曲式

![两行五线谱，展示二部曲式。](images/BinaryForm.jpg)

```alphatex
\tempo 100
\clef G2 \ts 4 4
:4 C5{txt "A"} D5 G4 E4 | G4 A4 G4 r | C5 D5 E5 D5 | \db F5 E5 C5 A4 |
E4{txt "B"} F4 E4 r | G4 A4 B4 D5 | G4 A4 B4 D5 | :1 C5
```

当作曲家想延长旋律，或者在音乐中还有更多话要说时，可以加入第三个段落来扩展作品。我们把这种格式称为**三部曲式**（TERNARY），因为它有三个明显不同的段落。有些作曲家会在这一段加入与 A 段相似的新旋律材料，有时则直接重复 A 段。下面的例子展示了三部曲式的格式，三个不同的段落由每行谱末尾的双小节线标出。

## 三部曲式

![三行五线谱，展示三部曲式。](images/TernaryForm-1024x427.jpeg)

```alphatex
\tempo 100
\clef G2 \ts 4 4
:4 C5{txt "A"} D5 G4 E4 | G4 A4 G4 r | C5 D5 E5 D5 | \db F5 E5 C5 A4 |
E4{txt "B"} F4 E4 r | G4 A4 B4 D5 | G4 A4 B4 D5 | \db :1 C5 |
:4 C5{txt "C"} D5 G4 A4 | B4 C5 F4 G4 | A4 B4 E4 F4 | G4 B4 C5 r
```

## 歌曲结构

即使是刚接触乐理的学生，二部曲式和三部曲式也应该很容易弄明白。不过，越过这两种曲式之后，我们就进入了曲式结构的一个新领域，需要耐心和时间才能辨认出来。纵观音乐史，作曲家使用过的曲式实际上有几十种之多。本节将介绍流行音乐、爵士乐和古典音乐中最常用的曲式。那么，我们就从歌曲结构开始。别忘了，我们用字母 A、B、C……依次标记不同的段落。不过，我们也可以用其他术语来定义歌曲的不同段落，这些术语是**主歌**（VERSE）、**副歌**（CHORUS）和**桥段**（BRIDGE）。主歌实实在在是歌曲的骨架，讲故事就发生在这里。副歌是在音乐上合适的间隔处反复出现的段落，有时会包含歌名，或者一句把各段主歌串联起来的重要句子。桥段是作曲家用来让歌曲在织体或调性上发生变化的手段。我们用 V 表示主歌（verse），C 表示副歌（chorus），B 表示桥段（bridge），来列出一些可能的组合。

最常见的歌曲结构之一，是主歌和副歌严格轮替，再加一个过渡回副歌的桥段：

V1 – C – V2 – C – V3 – B – C – V4

另一种常见的歌曲形式，是两段主歌之后接一段副歌，再加一个过渡回主歌的桥段：

V1 – V2 – C – V3 – V4 – C – B – V5 – C

如果故事很长，我们可以用下面这个“公式”来勾勒一个较长的格式，中间用桥段隔开，以求音乐上的平衡：

V1 – V2 – V3 – V4 – C – B – V5 – V6 – V7 – V8 – C

如果故事需要，作曲家也可以写得简洁而重复：

V1 – C – B – V2 – C – B – C – C

许多流行音乐作曲家喜欢用副歌，也就是**记忆点**（HOOK）来开头，这样他们也可以用它来结尾，形成一种首尾呼应的格式，给听者一种平衡感：

C- V1 – V2 – C – V3 – V4 – C

当作曲家希望每个段落都略有不同、没有任何重复段落时，我们就全部使用主歌：

V1 – V2 – V3 – V4 – V5 – V6

这种歌曲格式很少使用，除非有特殊的音乐情况，比如不受既有歌曲格式约束的音乐剧或戏剧。

## 奏鸣曲式

**奏鸣曲式**（Sonata Allegro Form，奏鸣快板曲式）诞生于音乐史上的古典主义时期，是那个时期音乐家使用的主要格式。许多学生起初可能会觉得这种曲式很难对付，但只要花足够的时间研究总谱和乐谱，他们不用听就能看出乐曲的曲式。奏鸣曲式由三个主要部分组成：**呈示部**（EXPOSITION）、**展开部**（DEVELOPMENT）和**再现部**（RECAPITULATION），另有两个可选部分：**引子**（INTRODUCTION）和**尾声**（CODA）。

呈示部包含两个决定其性质的主要部分：一个在主调（原调，即主音所在的调）上的主要主题或旋律，以及一个在对比调上的第二主题。

呈示部：

![奏鸣曲式的呈示部。](images/exposition.png)

```mermaid
flowchart LR
  A["THEME A = Tonic Key"] --- B["THEME B = Contrasting Key (V)"]
  classDef tonic fill:#ffffff,stroke:#18181b,color:#1d6fb8
  classDef contrast fill:#ffffff,stroke:#18181b,color:#dc2626
  class A tonic
  class B contrast
```

奏鸣曲式中的引子速度比呈示部慢，织体也略有不同。这一段是可选的，古典主义时期的作曲家用这个选项来平衡一首作品的整个乐章。

![奏鸣曲式的引子。](images/introduction.png)

```mermaid
flowchart LR
  INT["Introduction"] --- A["THEME A = Tonic Key"] --- B["THEME B = Contrasting Key (V)"] --- END[" "]
  classDef tonic fill:#ffffff,stroke:#18181b,color:#1d6fb8
  classDef contrast fill:#ffffff,stroke:#18181b,color:#dc2626
  classDef plain fill:#ffffff,stroke:#18181b,color:#18181b
  class A tonic
  class B contrast
  class INT,END plain
```

随着这种曲式的使用和发展，作曲家开始想办法把它拉长，通常是在乐句末尾做些小改动，这些改动一般称为“连接材料”，为听者进入下一段做好准备。

展开部：

展开部是这种曲式中一件神奇的工具，它让作曲家可以打开自然音和声（在第二部分中定义）的调性限制，并把呈示部的两个主题都用作创作素材。很多情况下，展开部是作品中被拉长的部分，听起来会和呈示部完全不同，其中有两个主题的片段和多次转调。其思路是：先陈述一个音乐想法，然后以多种变体展示出来，向听者呈现从这一个简单的音乐陈述中衍生出来的新材料。

再现部：

![奏鸣曲式的再现部。](images/recaptiulation.png)

```mermaid
flowchart LR
  A["THEME A = Tonic Key"] --- B["THEME B = Tonic Key"]
  classDef tonic fill:#ffffff,stroke:#18181b,color:#1d6fb8
  class A,B tonic
```

再现部是对呈示部两个主题的再次陈述，在曲式中营造一种平衡感，也为整首作品提供一个休憩之处。做法是：不仅第一主题在主调上再现，第二主题也在主调上再现，而不是在对比调上。这样设计是为了给听者一种整部作品终结和收束的感觉。

尾声：

**尾声**是出现在音乐作品结尾的小段落。它也是可选的，可以用来平衡整个曲式。作曲家用它来平衡作品的结尾，与开头可选的引子相呼应。

![奏鸣曲式的尾声。](images/coda.png)

```mermaid
flowchart LR
  A["THEME A = Tonic Key"] --- B["THEME B = Tonic Key"] --- CODA["Coda"]
  classDef tonic fill:#ffffff,stroke:#18181b,color:#1d6fb8
  classDef plain fill:#ffffff,stroke:#18181b,color:#18181b
  class A,B tonic
  class CODA plain
```

## 爵士乐曲式

爵士乐曲式很棘手。爵士作曲家很少遵循别人的规则，只按自己的来，所以有很多曲式在用，而且已经用了很多年。爵士音乐家结合二部曲式、三部曲式和歌曲格式来描述他们作品的曲式。在彼此交流这些格式时，我们又用回字母系统。A 段永远是主歌，B 段通常是某种副歌，C 段则用作桥段。在爵士乐中，即兴是关键，我们也可以用同样的术语标出独奏的段落。

很多时候，爵士作曲家会从简单的三部结构开始：

A – A – B

A – B – B

A – B – C

然后是刻意的重复：

A – B – A – B

作品越多样，就可以越长：

A – B – C – A – B – C

另一种流行的公式是把各段排成回文：

A – B – C – B – A

布鲁斯曲式：

布鲁斯有两种传统形式：十二小节和十六小节。为了学习的目的，我们重点讲十二小节布鲁斯，因为它用得更普遍。分析十二小节布鲁斯时，我们把它看成三个相等的部分，每部分四个小节长。此外，在标出曲式时，我们把这些部分里的调性区域用作可通用的标签，形成一种简写。第一个例子是按和弦分组的传统十二小节格式。学生学完或参考了本书的和声部分之后，布鲁斯的各种格式就会更容易理解。现在只需知道，传统格式中只用到三个和弦：主和弦 I、下属和弦 IV 和属和弦 V。这些标记可以像前面曲式中的标记一样实用，即 A-B-C 或 I-IV-V。

传统布鲁斯和弦进行：

![传统布鲁斯和弦进行。](images/BluesTraditionalForm.jpg)

```alphatex
\tempo 100
\clef G2 \ts common
:4 (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "IV7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*3 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*4 |
(Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (A3 C4 Eb4{acc forcenone} F4){slashed txt "V7"} (A3 C4 Eb4{acc forcenone} F4){slashed}*3 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "IV7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4
```

传统布鲁斯格式经由乡村音乐和摇滚乐进入了流行音乐。这两种音乐的早期形式都植根于传统布鲁斯的和声、旋律和节奏手法。流行音乐的很大一部分都是这些早期根基的延伸或演变，所以理解布鲁斯格式的曲式、并最终理解它的和声手法，是很重要的。

乡村和摇滚并不是仅有的借用布鲁斯曲式的音乐类型。爵士音乐家一直在演奏布鲁斯曲子，而且我们往往会在演奏中改动和弦。和弦替代是爵士乐中的常规做法，它让演奏者在即兴时有更宽广的音响调色板可以选择。和弦替代是有规则的，不能随便在哪儿换掉什么，必须讲究方法。

下面的例子展示了在传统布鲁斯上、只用原有的三个和弦可以做出的和弦替代。让和弦进行的调性更快地从一个和弦转到另一个和弦，会改变歌曲的感觉。这两种形式在演奏中都可以接受。演奏者会根据音乐上的判断来决定替代哪个和弦、何时替代，这种判断可能是事先定好的，也可能是在当下另一位音乐家的演奏需要时临时作出的。

使用和弦替代的布鲁斯和弦进行：

![使用和弦替代的布鲁斯和弦进行。](images/BluesChordSub.jpg)

```alphatex
\tempo 100
\clef G2 \ts common
:4 (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "IV7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "IV7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*3 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*4 |
(Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (A3 C4 Eb4{acc forcenone} F4){slashed txt "V7"} (A3 C4 Eb4{acc forcenone} F4){slashed}*3 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "IV7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (A3 C4 Eb4{acc forcenone} F4){slashed txt "V7"} (A3 C4 Eb4{acc forcenone} F4){slashed}*3
```

爵士演奏者也会到古典音乐领域去找和弦替代，借用较老的规则，把它们放进现代作品里。例如，巧妙地使用半音化。**半音化**（CHROMATICISM）是指使用歌曲所感知的调性区域之外的音或和弦。这些替代能让布鲁斯和弦进行更加丰满，绽放出调性色彩。音乐家会用“色彩”这个词来指某种特定的声音、演奏技巧，甚至一首歌的情绪。布鲁斯按其定义同时就是所有这些东西，甚至更多，所以用色彩来描述一个音乐事件是很常见的。

如果用力过猛，在曲式中不恰当的地方尝试替代，歌曲原本的意图就会丢失，听者也就没有了参照。所以，尽情玩，但要当心。

基于半音进行的和弦替代布鲁斯和弦进行：

![基于半音进行的和弦替代布鲁斯和弦进行。](images/BluesChordSub1.jpg)

```alphatex
\tempo 100
\clef G2 \ts common
:4 (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "IV7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "IV7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "raise root one half step"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed} | (Bb3{acc forcenone} Db4{acc forcenone} E4 G4){slashed txt "iv°7"} (Bb3{acc forcenone} Db4{acc forcenone} E4 G4){slashed}*3 |
(Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (A3 C4 Eb4{acc forcenone} F4){slashed txt "V7"} (A3 C4 Eb4{acc forcenone} F4){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (A3 C4 Eb4{acc forcenone} F4){slashed txt "V7"} (A3 C4 Eb4{acc forcenone} F4){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "I7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3
```

使用半音化和弦替代的爵士布鲁斯和弦进行：

![使用半音化和弦替代的爵士布鲁斯和弦进行。](images/BluesChordSub2.jpg)

```alphatex
\tempo 100
\clef G2 \ts common
:4 (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "Bb7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "Eb7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "Bb7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*4 | (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "Eb7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "raise root one half step"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed} | (Bb3{acc forcenone} Db4{acc forcenone} E4 G4){slashed txt "Edim7"} (Bb3{acc forcenone} Db4{acc forcenone} E4 G4){slashed}*3 |
(Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "Bb7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (A3 C4 D4 F4){slashed txt "Dmin7 (D7alt)"} (A3 C4 D4 F4){slashed txt "chord substitution"} (B3 D4 F4 G4){slashed txt "G7 (G7alt)"} (B3 D4 F4 G4){slashed} | (Bb3{acc forcenone} C4 Eb4{acc forcenone} G4){slashed txt "Cmin7 (C7)"} (Bb3{acc forcenone} C4 Eb4{acc forcenone} G4){slashed} (A3 C4 Eb4{acc forcenone} F4){slashed txt "F7"} (A3 C4 Eb4{acc forcenone} F4){slashed} | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "Bb7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed txt "Eb7"} (Bb3{acc forcenone} Db4{acc forcenone} Eb4{acc forcenone} G4){slashed} | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed txt "Bb7"} (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*3 | (Bb3{acc forcenone} D4 F4 Ab4{acc forcenone}){slashed}*2 (A3 C4 Eb4{acc forcenone} F4){slashed txt "F7"} (A3 C4 Eb4{acc forcenone} F4){slashed}
```
