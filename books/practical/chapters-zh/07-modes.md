# 2.3 · 调式

要学习的第一种调式叫作**伊奥尼亚**（IONIAN）调式，它的半音和全音公式与大调音阶相同。

![伊奥尼亚调式。](images/Ionian.jpg)

```alphatex
\tempo 80
\clef G2 \ts common
\barlineright lightlight :8 G4 A4 B4 C5 D5 E5 F#5 G5
```

下一种调式叫作**多利亚**（DORIAN）调式，它的构成与自然小调音阶相同。不过，在这个音阶中，第 6 音级升高一个半音。

![多利亚调式。](images/Dorian.jpg)

```alphatex
\tempo 80
\clef G2 \ts common
\barlineright lightlight :8 A4 B4 C5 D5 E5 F#5{txt "▲"} G5 A5
```

第三种调式叫作**弗里几亚**（PHRYGIAN）调式，它的构成是自然小调音阶降低第 2 音级。

![弗里几亚调式。](images/Phrygian.jpg)

```alphatex
\tempo 80
\clef G2 \ts common
\barlineright lightlight :8 B4 C5{txt "▼"} D5 E5 F#5 G5 A5 B5
```

第四种调式叫作**利底亚**（LYDIAN）调式，它的构成是大调音阶升高第 4 音级。

![利底亚调式。](images/Lydian.jpg)

```alphatex
\tempo 80
\clef G2 \ts common
\barlineright lightlight :8 C4 D4 E4 F#4{txt "▲"} G4 A4 B4 C5
```

第五种调式叫作**混合利底亚**（MIXOLYDIAN）调式，它的构成是大调音阶降低第 7 音级。

![混合利底亚调式。](images/Mixolydian.jpg)

```alphatex
\tempo 80
\clef G2 \ts common
:8 D4 E4 F#4 G4 A4 B4 C5{txt "▼"} D5
```

第六种调式叫作**爱奥利亚**（AEOLIAN）调式，它的构成与自然小调音阶相同。

![爱奥利亚调式。](images/AeolianMode-300x76.jpeg)

```alphatex
\tempo 80
\clef G2 \ts common
:8 E4 F#4 G4 A4 B4 C5 D5 E5
```

第七种调式叫作**洛克里亚**（LOCRIAN）调式。这种调式很难讨论，因为找不到一个类比，能把它和我们在即兴中常用的东西作比较。所以我们用半音/全音公式 H-W-W-H-W-W-W 来表示洛克里亚调式。

![洛克里亚调式。](images/Locrian.jpg)

```alphatex
\tempo 80
\clef G2 \ts common
\barlineright lightlight :8 F#4 G4 A4 B4 C5 D5 E5 F#5
```

## 我们如何使用音阶

在西方音乐发展之初，旋律是辨识一首歌的主要载体。后来，乐理家和作曲家会把旋律拆分成更小的部分，以便辨认音乐作品的不同部分。作曲家还开始把旋律的不同部分认作乐句，乐句的构建方式就像组织一个语法严谨的句子一样。分析旋律最初步、最基本的方法，是对 J.S. Bach、Haydn、Mozart 和 Beethoven 等公认的作曲大师所写的旋律进行**前句**（ANTECEDENT）与**后句**（CONSEQUENT）的拆分。爵士、布鲁斯和流行音乐的音乐家把这种手法称为**问答**（QUESTION AND ANSWER）或**呼应**（CALL AND RESPONSE）。

下面的例子勾勒出了呼应手法

![呼应手法。](images/CallandResponse.jpg)

```alphatex
\tempo 100
\clef G2 \ts 4 4
:4 F4{txt "Antecednt/Call"} Bb4 A4 C5 | \barlineright dashed D5 G4 F4 r | F4{txt "Consequent/Response"} G4 D5 Bb4 | \barlineright lightlight A4 G4 F4 r
```

换句话说，先有一个小节结构均衡的乐句或旋律，通常是四个或六个小节（不过为了简单起见，我们用两个小节）。接着是另一段长度和调都相同的旋律，跟在第一段旋律之后，合成一个更大的单元，从而在作品中体现出平衡与统一。

随着时间推移，作曲家对旋律的创作和运用变得如此纯熟，以至于除了辨识歌曲之外，他们开始给旋律安排另一项工作。有些作曲家用旋律来代表故事中的角色，在剧情需要这个角色出场时使用。例如，在 George Lucas 的前三部《星球大战》（*Star Wars*）电影（第 4、5、6 部）中，作曲家 John Williams 在旋律发展上十分出色，这让这几部电影能把观众吸引进故事里，并在不知不觉中牢牢抓住他们的注意力。每个角色都有代表自己的旋律或主题。每当这些角色出现在银幕上，观众就会听到这些主题。Williams 甚至创作了代表不同角色之间关系的旋律。任何熟悉美国流行文化的人，几乎都不可能在听到《帝国进行曲》（“Imperial March”）时，不联想到 Darth Vader（达斯·维达）沿着走廊走来的画面。

好的作曲家会利用音阶来汲取音乐素材。为了创造与最初想法相关联的新材料，作曲家会在旋律的构成中找到一种关系，并以多种方式加以利用。他们如何运用这些已有的关系，会产生出其他艺术素材；由于一切都基于最初的想法，这些素材最终会以非常微妙的方式与作品的各个部分联系起来。利用和操控数学与音乐上的关系来划分和分配旋律，称为**变奏**（VARIATION）。要成为一名好作曲家，就必须能用多种方式操控旋律发展，创作出多种**变奏**，以增加音乐的趣味。

从小处着手。写一些简短有效的旋律，并尝试找出各种方式来操控它们。最能听出这种手法运用的地方，是 Beethoven 的《第五交响曲》（5th Symphony）。整部作品建立在以简单、重复的方式使用的两个音上，这两个音推动了节奏和和声内容。听一听这首作品，听 Beethoven 如何巧妙地在整部作品中挥洒这个主要乐思：用不同的乐器、不同的音域、不同的力度，作为独奏和齐奏的乐句，甚至让整个管弦乐团一起演奏这个主题。即使在后面的乐章里，他也能找到新颖独特的方法来扭转或翻转这个主题，让它听起来像最初的陈述，同时又给听者带来新的东西去消化。

下一张图展示的是每个人在创作之旅开始时都会上的第一堂作曲课。只用两个音就把它们变成有音乐性的东西，这种能力是学习如何有效地创作出好的、平衡的旋律的重要一环。

从一个简单的两音主要主题开始，用彼此相距一个全音的 A 和 B 两个音来生成创作素材。我们先用两个音，是为了把每一种音乐构成手法单独拿出来学习。有了经验之后，一位老练的作曲家可以把下面列出的规则用在整个音阶和原创旋律上，甚至创造出自己的一套规则来遵循。好的作曲家会勾画出如何通过变奏扩展旋律的想法。我们从 B 音开始，按照音程结构倒过来走，也就是造出主要主题的镜像，以此扩展最初的陈述，这叫作**逆行**（RETROGRADE）。作曲家还可以根据音程关系把原主题倒置，创造出更多素材，这叫作**倒影**（INVERSION）。最后，我们可以把那个新的逆行动机再倒置，从而创造出旋律整体的又一部分。

![一行五线谱，展示主要主题、逆行、倒影和逆行倒影。](images/CompositionTechniques.jpg)

```alphatex
\tempo 80
\clef G2 \ts 4 2
\barlineright lightlight :1 A4{txt "Main Theme"} B4 | \barlineright lightlight A4{txt "Retrograde"} G4 | \barlineright lightlight B4{txt "Inversion"} A4 | \barlineright lightlight G4{txt "Retrograde Inversion"} A4
```

一旦构建出一段扎实的旋律，作曲家就可以用简单的数学和音程测量把作品向上或向下移调，引出新的旋律动机，然后再移调那个旋律动机，如此往复，产生出看似无穷无尽的音乐材料。为一段旋律创作多个版本，也会提示该选择哪种和声结构，或者是否要自己创造一种。旋律中音与音之间的间隔，还可以决定作曲家用来写出一段旋律的节奏时值，或者决定旋律在讲故事的过程中何时出现。
