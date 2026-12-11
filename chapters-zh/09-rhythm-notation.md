# 4.1 · 记谱

节奏可能是音乐人最好的朋友，也可能是他们最可怕的噩梦。音乐中用来勾勒节奏的符号，和旋律、和声用的是不同的“语言格式”，但它们与旋律、和声配合使用，才能构成一首完整的歌曲。节奏也有自己的一套规则，所以我们必须学会一门“语言中的语言”，才能把自己的全部才智发挥到写音乐上。

要真正理解节奏，学乐理的学生必须另外安排练习时间，专门学习数拍子和辨认节奏型。为此，学生必须了解节奏有哪些基本构件，以及我们如何把它们运用到作曲中。

## 记谱

作曲家和音乐人在乐谱上数节奏、读节奏时，有一套标准规则。有好几种符号代表不同的时间单位，这些单位可以直接使用，也可以加以变化，从而营造出有趣的声音或织体。这些时间单位既可以表示在一段时间内发出声音，也可以表示在一段时值内不发出声音。表示不发声的记号叫作**休止符**（REST），意思是演奏者此时什么都不用做，只要跟着时间的推移数好拍子，知道什么时候重新进入歌曲、继续演奏。每一种时值都有一个表示演奏的符号和一个表示休止的符号。

下面是代表时间单位、用来指示演奏者的各种符号。学会辨认某个音符、了解它在五线谱上是怎么“画”出来的，以便一眼认出它，需要花些时间。然后，试着把每个音符和表示同样时值的“休止”符号对应起来，这样就能快速认出它们。能迅速分析一段节奏，大脑就能腾出精力去关注音乐演奏中其他重要的因素。学生要靠自己把这些符号背得滚瓜烂熟、再也忘不掉，然后通过练习运用这些知识。练习的办法是尽可能多地找乐谱，把其中的每一个节奏从头到尾都数一遍。市面上有不少乐器教程或其他乐理书，里面有成百上千个音乐例子，可以拿来数、拿来挑战大脑。把这件事作为日常练习的一部分坚持下去，是熟悉这种把字母、分数和算术结合起来的独特用法的唯一途径。

下面的例子列出了读谱时会迎面碰到的各种节奏。我们用单线谱表，这样就能只关注节奏本身，更快地吸收信息。我们从时值最长的音符开始。

全音符

![全音符的记谱。](images/WholeNote.jpg)

```alphatex
\tempo 80
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:1 F5{lyrics "Whole Note" beam up} | r{lyrics "Whole Rest"}
```

左边的全音符是一个空心圆圈，可以放在谱表的任何一个间或线上，演奏者必须奏满四拍。如果演奏者看到的是例子右边的符号，就必须保持安静四拍。

二分音符

![二分音符的记谱。](images/HalfNote.jpg)

```alphatex
\tempo 80
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:2 F5{lyrics "Half Note" beam up} r{txt "Half Rest"}
```

把全音符一分为二，就得到一个持续两拍的音符。这个音符是一个连着一条竖线的圆圈。音乐人把这条竖线叫作符干。符干很重要，因为随着我们不断把时值对半切分，它是辨认其他节奏的关键。这个例子右边的符号表示演奏者保持安静两拍。

如果把二分休止符和全休止符比较一下，就会发现全休止符总是挂在一条线的下方，而二分休止符则坐在一条线的上方。

四分音符

![四分音符的记谱。](images/QuarterNote.jpg)

```alphatex
\tempo 80
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:4 F5{lyrics "Quarter Note" beam up} r{txt "Quarter Rest"} :2 r
```

接下来，我们把二分音符切成两等份，得到的就是四分音符。这个音符是一个带符干的实心圆圈，时值为一拍。例子中紧挨着音符的那个“弯弯曲曲”的符号是四分休止符，它的时值同样是一拍。注意上面例子最右边的二分休止符：一个四分音符加一个四分休止符之后，在 4/4 拍里还剩两拍需要处理；最后这两拍的安静就用二分休止符来表示。

八分音符

![八分音符的记谱。](images/EighthNote.jpg)

```alphatex
\tempo 80
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:8 F5{lyrics "Eighth Note" beam up} r{txt "Eighth Rest"} :4 r :2 r
```

把四分音符一分为二，就得到八分音符。这个音符是一个带符干的实心圆圈，但符干顶端有一个小记号，音乐人称之为符尾。音符上的符尾越多，时值就越短。这是最需要理解的音符之一，因为它是所有音乐背后的节奏框架。这个音符的时值是半拍。事实上，较短的时值成了音乐人之间相互传达一首歌曲感觉的工具。他们把这称为**拍子细分**（SUBDIVIDING THE BEAT），意思是去感受计量单位之间的空隙，确保听众和其他演奏者都能感受到歌曲的律动。紧挨在八分音符右边的符号，即一条斜线加一个反向的符尾，就是时值相同的对应休止符（八分休止符）。

十六分音符

![十六分音符的记谱。](images/SixteenthNote.jpg)

```alphatex
\tempo 80
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:16 F5{lyrics "Sixteenth Note" beam up} r{txt "Sixteenth Rest"} :8 r :4 r :2 r
```

把八分音符再切成两半，就得到十六分音符，时值更短。即使在较慢的速度下，这个音符也走得很快。它是一个带符干的实心圆圈，符干上有两个符尾。对应的休止符时值相同，和它的音符一样，带有两个反向的符尾。

## 数节奏

我们已经认识了用来表示各种时值（也就是节奏）的符号，接下来必须学会如何把它们分组，并且以一种能让其他演奏者和听众对所听到的内容理解出音乐意义的方式，来传达这种分组。我们用一套由数字和字母组成的系统来做到这一点，把节奏分组成可以感受到、也可以在谱表上用图形表示出来的时间单位。

这个例子演示了我们如何用数字来标出一个小节里的各拍。一进入新的小节，就重新从 1、2、3、4 开始数，以此类推。之所以这样数，是因为四分音符是拍子单位。我们用数字来标示拍子单位。

![四分音符数拍演示。](images/CountingQuarterNotes-300x128.jpeg)

```alphatex
\tempo 80
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:4 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up}
```

*如果作曲家想要更短的八分音符，我们就用数字标出各拍，而用 + 号标出数字之间的音符。音乐人把这个符号读作“and”（英文“和”的意思，念作“安得”）。*

![八分音符数拍演示。](images/CountingEighthNotes-300x101.jpeg)

```alphatex
\tempo 80
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4 \beaming 8 4 4
:8 F5{txt "1" beam up} F5{txt "+" beam up} F5{txt "2" beam up} F5{txt "+" beam up} F5{txt "3" beam up} F5{txt "+" beam up} F5{txt "4" beam up} F5{txt "+" beam up}
```

当乐谱里出现十六分音符时，我们用数字标出各拍，仍然用 + 标出八分音符的位置。我们还必须标出八分音符之间的那些音。为此，音乐人在数字后面紧跟字母“e”，在这一拍的最后用字母“a”，读作“ah”。把十六分音符大声数出来，听起来就是“one ee and ah, two ee and ah”（即“1 e + a, 2 e + a”，数字照英文读，e 念作“伊”，+ 念作“安得”，a 念作“啊”），依此类推。

![十六分音符数拍演示。](images/CountingSixteenthNotes-300x81.jpeg)

```alphatex
\tempo 60
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:16 F5{txt "1" beam up} F5{txt "e" beam up} F5{txt "+" beam up} F5{txt "a" beam up} F5{txt "2" beam up} F5{txt "e" beam up} F5{txt "+" beam up} F5{txt "a" beam up} F5{txt "3" beam up} F5{txt "e" beam up} F5{txt "+" beam up} F5{txt "a" beam up} F5{txt "4" beam up} F5{txt "e" beam up} F5{txt "+" beam up} F5{txt "a" beam up}
```

有时候，作曲家喜欢把歌曲的节奏按三个一组来分，而不是前面讲的二二分组。因为它们三个一组，我们称之为**三连音**（TRIPLETS），数法也稍有不同。数字依然用来标出拍子，但音节变了。音乐人用*“la”数三连音的第二个音，用“li”*数这一拍的最后一个音（即“1 la li”，la 念作“拉”，li 念作“里”）。下面的例子是八分音符三连音。

![八分音符三连音数拍演示。](images/Counting8thTriplets-300x89.jpeg)

```alphatex
\tempo 70
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:8{tu 3} F5{txt "1" beam up} F5{txt "la" beam up} F5{txt "li" beam up} F5{txt "2" beam up} F5{txt "la" beam up} F5{txt "li" beam up} F5{txt "3" beam up} F5{txt "la" beam up} F5{txt "li" beam up} F5{txt "4" beam up} F5{txt "la" beam up} F5{txt "li" beam up}
```

我们可以像前面的例子那样，把这些音符再对半切分，这时就需要另一套说法来分辨这一拍里的每个音。十六分音符三连音叫作六连音（Sextuplets），因为它们六个一组。我们保留数字来标出拍子，也保留“la”和“li”，但在每两个音之间加上“ta”（念作“塔”），即“1 ta la ta li ta”。

![十六分音符三连音数拍演示。](images/Counting16Triplelts-1-1024x178.jpeg)

```alphatex
\tempo 40
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 4 4
:16{tu 6} F5{txt "1" beam up} F5{txt "ta" beam up} F5{txt "la" beam up} F5{txt "ta" beam up} F5{txt "li" beam up} F5{txt "ta" beam up} F5{txt "2" beam up} F5{txt "ta" beam up} F5{txt "la" beam up} F5{txt "ta" beam up} F5{txt "li" beam up} F5{txt "ta" beam up} F5{txt "3" beam up} F5{txt "ta" beam up} F5{txt "la" beam up} F5{txt "ta" beam up} F5{txt "li" beam up} F5{txt "ta" beam up} F5{txt "4" beam up} F5{txt "ta" beam up} F5{txt "la" beam up} F5{txt "ta" beam up} F5{txt "li" beam up} F5{txt "ta" beam up}
```

刚开始数奇数拍子和复拍子时可能会让人发怵，尤其是速度很快的时候。不过，上面讲的规则和原理同样适用于不同的数字体系。下面的例子是一段 5/8 拍的节奏：分组是奇数，而且拍子单位是更小的音符时值。我们仍然用数字标出每一拍。不过，由于分组是奇数，5/8 拍可以有两种分法，音乐人称之为 2-3 分组或 3-2 分组。

![5/8 拍数拍演示。](images/Counting5-8-300x79.jpeg)

```alphatex
\tempo 60
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 5 8 \beaming 8 3 2
:8 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up} | \beaming 8 2 3 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up}
```

对初学乐理的学生来说，6/8 拍尤其困难。它解释起来非常简单，但在演奏中运用起来却可能令人头疼。我们仍然用数字标出一个小节里的每一拍。问题往往出在节奏的分组上。两组三个音在音乐上可能会被感受成两个大单位，如果听众或学乐理的学生没有意识到这一点，就会被误导。在乐队或管弦乐团这样的大型合奏中演奏时，每个人都必须细分拍子，才能知道自己的声部如何融入整个团体。两个大拍与实际的 6 个单独小拍之间的这种感觉对比，可能很难把握和演奏。

![6/8 拍数拍演示。](images/Counting6-8time-300x122.jpeg)

```alphatex
\tempo 60
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 6 8 \beaming 8 3 3
:8 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up} F5{txt "6" beam up}
```

像 7/8 这样的其他奇数拍子也可以有两种分组方式。在 7/8 拍里，我们可以按 3-4 分组，也可以按 4-3 分组。无论哪种分法，数字仍然标示着小节里的每一拍。

![7/8 拍数拍演示。](images/Counting7-8-300x64.jpeg)

```alphatex
\tempo 60
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 7 8 \beaming 8 3 4
:8 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up} F5{txt "6" beam up} F5{txt "7" beam up} | \beaming 8 4 3 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up} F5{txt "6" beam up} F5{txt "7" beam up}
```

像下面 9/8 拍这样的复拍子也有问题。为了方便，我们可以把它们按三个一组来分，但每一拍仍然要编号。这里的问题在于三个一组的均匀分组：如果没有意识到这一点，听众或学乐理的学生可能会把三个一组的大单位当成拍子，而实际上拍子是那些小单位。12/8 拍的例子也是如此。

![9/8 拍数拍演示。](images/Counting9-8-300x92.jpeg)

```alphatex
\tempo 60
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 9 8 \beaming 8 3 3 3
:8 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up} F5{txt "6" beam up} F5{txt "7" beam up} F5{txt "8" beam up} F5{txt "9" beam up}
```

![12/8 拍数拍演示。](images/Counting12-8-300x69.jpeg)

```alphatex
\tempo 60
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 12 8 \beaming 8 3 3 3 3
:8 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up} F5{txt "6" beam up} F5{txt "7" beam up} F5{txt "8" beam up} F5{txt "9" beam up} F5{txt "10" beam up} F5{txt "11" beam up} F5{txt "12" beam up}
```

细分复拍子时，我们沿用和前面一样的公式：数字标出小节里的具体拍子，表示“and”的符号（+）用来标出细分的位置，如下例所示。

![6/8 拍数拍演示。](images/Counting6-8time-1-300x122.jpeg)

```alphatex
\tempo 60
\track "Piano" \instrument 0
\staff {score 1} \clef neutral \ts 6 8 \beaming 8 3 3
:8 F5{txt "1" beam up} F5{txt "2" beam up} F5{txt "3" beam up} F5{txt "4" beam up} F5{txt "5" beam up} F5{txt "6" beam up}
```

通过研究构成节奏的基本构件，以及它们如何作为一个整体来界定一段音乐，我们可以更深入地理解整个音乐。做到这一点的方法是学习“全音符分解”（The Whole Note Break Down）。下面的图表演示了各种节奏符号之间的关系，以及它们如何界定创作或阅读节奏时必须遵循的节奏规则。从全音符开始，每个符号都代表一个时间单位。这些时值之间存在数学关系，使多种节奏可以同时存在于同一个时间框架之内。

## 全音符分解

![全音符分解。](images/whole-note-breakdown.png)

```mermaid
flowchart TD
  W["1 whole note<br/>4 counts"] -- "split in two" --> H["2 half notes<br/>2 counts each"]
  H -- "split in two" --> Q["4 quarter notes<br/>1 count each"]
  Q -- "split in two" --> E["8 eighth notes<br/>½ a count each"]
  E -- "split in two" --> S["16 sixteenth notes<br/>¼ a count each"]
  linkStyle 0 stroke:#dc2626,stroke-width:2px
  linkStyle 1 stroke:#eab308,stroke-width:2px
  linkStyle 2 stroke:#18181b,stroke-width:2px
  linkStyle 3 stroke:#16a34a,stroke-width:2px
```

## 节拍与拍号

上面的图表展示了我们用来表示希望某个音符演奏多长时间（时值）的符号。读谱最重要的工具之一，就是理解拍号是如何运作的。我们的数字表示法来自一种数学：从全音符开始，把一切都对半切分，直到得到非常小的时间块。全音符有 4 拍，把它分开得到 ½（二分之一），再分得到 ¼（四分之一），再分得到 ⅛（八分之一），再分得到 1/16（十六分之一）。然后，我们用这些基于简单分数运算的分组，来界定大段的音乐。

流行音乐制作中最常用的节拍叫作**普通拍子**（COMMON TIME），也就是 4/4 拍。这种节拍对非音乐人来说很容易感受，而且可以均匀地划分，所以节奏结构好记。我们之所以叫它“普通”，是因为它在所有音乐创作中几乎占据统治地位。

普通拍子

![普通拍子演示。](images/common-time.png)

```mermaid
flowchart LR
  subgraph TS["4/4 time signature"]
    direction TB
    TOP["4 (top number)"]
    BOT["4 (bottom number)"]
  end
  TOP --> A["How Many Beats Per Measure"]
  BOT --> B["Which Note Gets the Beat"]
  linkStyle 0 stroke:#3b6fb6,stroke-width:2px
  linkStyle 1 stroke:#dc2626,stroke-width:2px
```

我们借助全音符分解图来理解拍号下方数字的含义。因为拍号下方是 4，所以四分音符是拍子单位。如果下方是 8，那么八分音符就是每小节的拍子单位。我们可以按照简单的数学公式混合搭配各种节拍，创造出复杂多样的律动型，以更高效、更清晰的方式帮助界定一首作品。

我们把**节拍**（METER）分为两类：**单拍子**（SIMPLE METER）和**复拍子**（COMPOUND METER）。单拍子是均匀的，可以被偶数单位整除，通常是 2 和 4。复拍子则按奇数分组，例如 5、6 或 7。

单拍子：

![单拍子。](images/SimpleMeter-1024x142.jpeg)

```alphatex
\tempo 80
\clef G2 \ts 4 4
:1 r | \ts 3 4 r | \ts 2 4 r | \ts 1 4 r
```

复拍子：

![复拍子。](images/CompoundMeters.jpg)

```alphatex
\tempo 80
\clef G2 \ts 9 8
:1 r | \ts 7 8 r | \ts 6 8 r | \ts 5 8 r
```

当作曲家需要根据音乐需要改变时间尺度时，他们常常把单拍子和复拍子按某种模式混合在一起，这种模式是曲式中的一个较小单位，或者说是构成整部作品的一个较小部分。对刚开始学数拍子、学感受节奏的人来说，混合节拍可能非常棘手。要慢慢来，因为有时候尽管数学很简单，结果却不会像你想的那样。

## 混合节拍

![混合节拍。](images/MixedMeter-1024x135.jpeg)

```alphatex
\tempo 80
\clef G2 \ts 9 8
:1 r | \ts 4 4 r | \ts 6 8 r | \ts 5 4 r
```

上面的例子展示了一段在偶数拍子和奇数拍子之间来回变换的复拍子作品，它营造出一种特定的律动和感觉。作曲家可以通过对节奏转换（rhythmic modulation）运用不同的数学方式，用两种方法来改变节奏：

1.  原来的拍子单位自始至终保持不变，这样节奏分组相对于开头时就变得灵活。
2.  每次换拍子时都改变拍子单位，这意味着原来的感觉会因为节奏时间的加快或放慢而改变。

在带有节拍转换（metric modulation）或节奏转换的作品中，作曲家会在换拍子的地方把自己的意图标在乐谱上。他们可以选择保持原来的节拍单位不变，这样换拍子后会产生一种特定的律动或节奏效果，听起来与整部作品更协调。反过来，如果他们想让歌曲的节奏发生更戏剧性的变化，就可以选择在每次节奏转换时都改变单位。这种情况演奏起来特别困难，除非你上音乐学院、成为音乐专业的学生，否则可能不会遇到。音乐专业的学生必须不停地练习，演奏大量考验节奏功底的曲子，才能称自己为职业音乐人。

*对刚开始学乐理的学生来说，准备一个节拍器非常重要。它能帮你保持稳定的速度，从而在没有和声和旋律的情况下单独练习节奏。任何学生都可以利用现成的乐谱或教程来做这件事，尤其是打击乐教程。很多打击乐教程专门讲节奏的理解，因为打击乐手的工作很大一部分就是为一首歌提供感觉和律动，让乐队其他人在上面演奏。*
