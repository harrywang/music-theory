# 主题 6：和弦功能的实际运用

## 6.1. 和弦转位
视频：[和弦转位](https://media.ed.ac.uk/media/1_hpxxcwep)

下面是 C 大三和弦的各个转位：

![图：6.1. 和弦转位](images/image72.png)

```alphatex
\tempo 80
\clef G2 \ts 3 4
:4 (C4 E4 G4){txt "C"} (E4 G4 C5){txt "(b)"} (G4 C5 E5){txt "(c)"}
```

A 小三和弦的各个转位：

![图：6.1. 和弦转位](images/image73.png)

```alphatex
\tempo 80
\clef G2 \ts 3 4
:4 (A3 C4 E4){txt "Am"} (C4 E4 A4){txt "(b)"} (E4 A4 C5){txt "(c)"}
```

属七和弦的各个转位：

![图：6.1. 和弦转位](images/image74.png)

```alphatex
\tempo 80
\clef G2 \ts 4 4
:4 (G3 B3 D4 F4){txt "Gm7"} (B3 D4 F4 G4){txt "(b)"} (D4 F4 G4 B4){txt "(c)"} (F4 G4 B4 D5){txt "(d)"}
```

其他类型的七和弦同样可以有三个转位。下面是 C 小七和弦：

![图：6.1. 和弦转位](images/image75.png)

```alphatex
\tempo 80
\clef G2 \ks Eb \ts 4 4
:4 (C4 Eb4 G4 Bb4){txt "Cm7"} (Eb4 G4 Bb4 C5){txt "(b)"} (G4 Bb4 C5 Eb5){txt "(c)"} (Bb4 C5 Eb5 G5){txt "(d)"}
```

**动手试试：**

在键盘上练习三和弦和七和弦的转位，并练习把它们写下来。

#### 用原位和弦作为结束和弦

乐曲常常结束在原位和弦上，因为原位和弦能带来终结感和稳定感。下面是《小星星》（*Twinkle Twinkle Little Star*），结束在原位主三和弦上：

![图：用原位和弦作为结束和弦](images/image76.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks F \ts 4 4
:4 F4 F4 C5 C5 | D5 D5 :2 C5 | :4 (G4 Bb4) (G4 Bb4) (F4 A4) (F4 A4) | (E4 G4) (E4 G4) :2 (C4 F4)
\staff {score} \clef F4 \ks F
:1 r | r | :4 Bb3 Bb3 C4 C4 | (C3 C4){txt "V"} (C3 Bb3) :2 (F3 A3){txt "Ia"}
```

（视频中约 04:15 处演奏）

#### F 大调中的 Ic V7 I 和弦进行

![图：F 大调中的 Ic V7 I 和弦进行](images/image77.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks F \ts 4 4
:4 (D4 F4 Bb4){txt "IVb"} (F4 A4){txt "Ic"} :2 (D4 G4){txt "iib"}
\staff {score} \clef F4 \ks F
:4 D3{txt "Bb maj"} C3{txt "F maj"} :2 Bb2{txt "G minor"}
```

#### 经过第二转位和弦

在视频 05:50 处，John 演奏了这个例子，其中再次用到了第二转位。我们仍然在 F 大调：

![图：经过第二转位和弦](images/image78.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks F \ts 4 4
:4 (F4 A4){txt "Ic"} (E4 G4){txt "V7"} :2 (C4 F4){txt "I"}
\staff {score} \clef F4 \ks F
:4 (C3 C4){txt "F maj"} (C3 Bb3 C4){txt "C7"} :2 (F2 A3){txt "F maj"}
```

### 视频文字稿

**\[00:05\]** 大家好。我们已经讲过了最重要的几个和弦，不过到目前为止只用过它们的原位。正如你们当时听到的，我们用一个音名来称呼和弦，比如 C 大三和弦。就是这个。现在该来看看它们的转位了。拿一个 C 大三和弦来说，显然它有三种可能的位置，也就是我们所说的原位、第一转位和第二转位。我们用的是同样三个音，只是叠置的方式不同。我们把这几个，这几个相同的音的顺序调换一下。而这，这几个和弦听起来感觉略有不同。原位听起来坚实、明确。第一转位也许没那么稳，需要继续进行。而第二转位则迫切要求进行到别的地方去。我们稍后会更详细地讨论第二转位。不过眼下，我们先再看几个和弦和它们的转位。我们来看 A 小调，因为这当然既适用于大三和弦，也适用于小三和弦。A 小三和弦原位，A 小三和弦第一转位，A 小三和弦第二转位。再来看 G 大三和弦的原位、第一和第二转位，最后是 C 小三和弦的原位、第一和第二转位。你们也听说过一些有四个音的和弦，其中最主要的一个就是属七和弦，它有四个音。显然，一个四音和弦除了原位之外，还会有三个转位。那我们就来看看 C 大调里的属七和弦。这是 C 大调。它的属七和弦原位听起来是这样的。然后是第一转位、第二转位，还有第三转位。三个转位。再来一个，降 E 大调。属七和弦的原位、第一转位、第二转位和第三转位。同一个和弦用不同的转位，就能让音乐富于变化，因为每个转位都有它自己的感觉。

**\[03:16\]** 比如说，原位的终结感意味着，在一首乐曲的结尾几乎总能找到原位和弦。你会觉得音乐已经停下来、归于平静了。我们来举个例子。拿一首像《小星星》这样简单的歌来说，如果让它结束在第一转位上，听起来就不太对劲。和弦是对的，但转位不对。如果结束在第二转位上，听起来就更奇怪了。我们肯定会觉得还没有回到家。但如果按正确的方式，在结尾用原位，听起来就是这样。有一种终结感。所以选对转位很重要，不只是在乐曲结尾，就像我们刚才听到的那样，而是在整首音乐中，在任何一首乐曲的始终都是如此。这样，我们所说的和声进行才会听起来悦耳、流畅。

**\[04:39\]** 我们可以讨论的和弦进行有很多，但有一个非常常见的进行，同样出现在乐曲结尾附近，或者乐曲某一段落的结尾，那就是我们所说的 Ic V I。我们暂且还用 F 大调。Ic 是主和弦的第二转位，接着是属和弦，然后是原位主和弦。这就是 F 大调中的 Ic V I。这里的第二转位非常想要继续进行，这有助于和声强有力地推向乐曲的最后一个和弦。第二转位是一个必须非常谨慎使用的和弦。真正说来，它主要只出现在两种情况下：一种就是刚才讲的终止式，另一种是我们所说的经过第二转位和弦，三个和弦非常平稳地进行，低音作级进。也就是说，低音线条要像这样按级进行。所以这三个和弦中间的那个就是经过第二转位和弦。我再弹一遍。可以说，这个和弦受到了两边和弦的保护。这就是使用第二转位的一种正确方式，而另一种，再重复一遍，就是 Ic V I 终止式。

## 6.2. 终止式
视频：[终止式](https://media.ed.ac.uk/media/1_eekvbvn2)

### 完全终止与半终止

下面再次给出 D 大调的**完全终止**：

![图：完全终止与半终止](images/image79.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks D \ts 3 4
:4 (E4 G4 A4 C#5){txt "A7"} :2 (F#4 A4 D5){txt "D"}
\staff {score} \clef F4 \ks D
:4 (A2 A3){txt "V7"} :2 (D3 D4){txt "I"}
```

下面是 John 演奏的**半终止**例子：

![图：完全终止与半终止](images/image80.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks D \ts 4 4
:4 (A4 D5 F#5){txt "D"} (A4 C#5 E5){txt "A"} (A4 D5){txt "D"} (F#4 A4 D5) | :1 (E4 A4 C#5){txt "A"}
\staff {score} \clef F4 \ks D
:4 D4{txt "I"} A3{txt "V"} (F#3 D4){txt "I"} (D3 D4){txt "I"} | :1 (A2 A3){txt "V"}
```

注意，真正的半终止，即从 D 大三和弦到 A 大三和弦，只出现在最后两个和弦。

### 阻碍终止（伪终止）

这里我们在 D 大调，乐句结束在 vi 级和弦，即 B **小**三和弦上。

![图：阻碍终止（伪终止）](images/image81.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks D \ts 4 4
:4 (D4 F#4){txt "Ic"} (C#4 E4){txt "V"} :2 (B3 D4){txt "vi (B minor)"}
\staff {score} \clef F4 \ks D
:4 (A2 A3) (A2 A3) :2 (B2 F#3)
```

把它和完全终止的例子比较一下：

![图：阻碍终止（伪终止）](images/image82.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks D \ts 4 4
:4 (D4 F#4){txt "Ic"} (C#4 E4){txt "V"} :2 (A3 D4){txt "I"}
\staff {score} \clef F4 \ks D
:4 (A2 A3) (A2 A3) :2 (D3 F#3)
```

再次注意，第一个和弦只是为了提供上下文——真正的终止式是从 V 到 vi 的进行。

G 小调的小调例子：

![图：阻碍终止（伪终止）](images/image83.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks Gminor \ts 4 4
:4 (G4 Bb4){txt "Ic"} (F#4 A4){txt "V"} :2 (Eb4 G4){txt "VI (Eb maj)"}
\staff {score} \clef F4 \ks Gminor
:4 (D3 D4) (D3 D4) :2 (Eb3 Bb3)
```

与小调的完全终止相比较：

![图：阻碍终止（伪终止）](images/image84.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks Gminor \ts 4 4
:4 (G4 Bb4){txt "Ic"} (F#4 A4){txt "V"} :2 (D4 G4){txt "I"}
\staff {score} \clef F4 \ks Gminor
:4 (D3 D4) (D3 D4) :2 (G3 Bb3)
```

#### 变格终止 / 混合利底亚调式

![图：变格终止 / 混合利底亚调式](images/image85.png)

这里有个问题值得思考：这个变格终止的和弦进行也可以叫作混合利底亚终止。为什么？还记得 [1.4. 音阶补充](02-notes-scales-notation.md#14-more-on-scales) 中对调式的讨论吗？只用键盘上的白键，从 G 弹到高八度的 G，会得到一组特定的全音和半音排列，我们称之为混合利底亚调式。它的特点是听起来具有大调色彩，但第七级是降低的。正如 John 所演示的，我们可以移调演奏调式（就像我们一直在移调演奏大调和小调一样）。这个例子中那首著名歌曲的旋律就遵循混合利底亚调式。这种进行在摇滚和放克（funk）音乐中很常见，想进一步了解的话，你也许会喜欢这个 YouTube 链接：[混合利底亚小合集（Mixolydian Mini-Montage）](http://www.youtube.com/watch?v=vmiUs9KUExE)。

### 视频文字稿

**\[00:05\]** 在**第四周**，我们了解了一些终止式：我们讲了完全终止，它出现在乐曲的结尾，听起来非常有终结感；我们也讲了半终止，有时也叫 half cadence，它是音乐暂时停顿的地方，之后音乐还会进行到别处。比如，如果我们在 D 大调，可能会听到这样一段。这显然不是乐曲的结尾。它结束在一个半终止上。不过还有另外两种重要的终止式需要了解。第一种是我们所说的阻碍终止，有时也叫伪终止。

**\[00:55\]** 现在，回想一下我们的 Ic-V-I 终止式，但只改动其中一个和弦。如果把最后一个和弦换成六级和弦，也就是下中音和弦，听起来就是这样。听起来很不一样。我们再比较一次。我想你会同意，“阻碍”和“伪”这两个词都很好地描述了这里的效果。音乐显然必须继续下去。

**\[01:36\]** 我再给你们弹一个例子。刚才那个是 D 大调，我们再来一个 G 小调的。这是 G 小调中的 ic-V-i。这是 G 小调中的阻碍终止。进行到六级和弦，这时音乐要求、要求它继续下去。

**\[02:05\]** 我们需要了解的另一种终止式叫变格终止，有时也叫赞美诗终止或教会终止，因为在赞美诗结尾的“阿们”（Amen）中经常能听到它。它是从四级和弦到一级和弦，也就是从下属和弦到主和弦，这里是在 F 大调。这种终止式在中世纪和文艺复兴时期的教会音乐中用得非常多，后来也一直在用。有意思的是，我们发现它也经常出现在较新的音乐里，出现在布鲁斯、摇滚和流行音乐中。披头士乐队（Beatles）的歌曲里就能找到不少例子。比如《With a Little Help from My Friends》，它的最后三个和弦是……其中最后两个构成了变格终止，IV - I。

有意思的是，这里还多了一种特别的味道，这来自倒数第三个和弦的影响。这个和弦建立在降低的导音上。这是 E 大调音阶。导音，这次换成降低的导音，这就得到了我们所说的混合利底亚调式。如果在那个 D 上构建一个和弦，就得到了那首歌的倒数第三个和弦。有意思的是，《Hey Jude》里也用到了它。这是 *Hey Jude* 的最后几个和弦。最后两个是变格终止，倒数第三个是混合利底亚和弦。

## 6.3. 和弦名称
视频：[和弦名称](https://media.ed.ac.uk/media/1_zh72duxz)

我们已经看过了所有的自然音阶三和弦，不过还是要确认一下，我们已经认清（并记住）了所有正式的乐理名称。这些名称*既*可以用来称呼音级（音），也可以用来称呼建立在该音级上的三和弦或扩展和弦。

F 大调中的自然音阶三和弦：

![图：6.3. 和弦名称](images/image86.png)

```alphatex
\tempo 80
\clef G2 \ottava 8vb \ks F \ts 4 4
:1 (F3 A3 C4){ch "Fmaj" txt "I (Tonic)"} | (G3 Bb3 D4){ch "G minor" txt "ii (supertonic)"} | (A3 C4 E4){ch "A minor" txt "iii (mediant)"} | (Bb3 D4 F4){ch "Bb maj" txt "IV (subdominant)"} | (C4 E4 G4){ch "C maj" txt "V (dominant)"} | (D4 F4 A4){ch "D minor" txt "vi (submediant)"} | (E4 G4 Bb4){ch "E dim" txt "vii (leading tone)"}
```

这里是 C 大调中的：

![图：6.3. 和弦名称](images/image87.png)

```alphatex
\tempo 80
\clef G2 \ts 4 4
:1 (C4 E4 G4){ch "Cmaj" txt "I (Tonic)"} | (D4 F4 A4){ch "D minor" txt "ii (supertonic)"} | (E4 G4 B4){ch "E minor" txt "iii (mediant)"} | (F4 A4 C5){ch "F maj" txt "IV (subdominant)"} | (G4 B4 D5){ch "G maj" txt "V (dominant)"} | (A4 C5 E5){ch "A minor" txt "vi (submediant)"} | (B4 D5 F5){ch "B dim" txt "vii (leading tone)"}
```

当然，正如你之前看到的，所有这些三和弦都可以扩展为七和弦。下面再次以 C 大调为例：

![图：6.3. 和弦名称](images/image88.png)

```alphatex
\tempo 80
\clef G2 \ts 4 4
:1 (C4 E4 G4 B4){ch "Cmaj7" txt "Imaj7 (Tonic)"} | (D4 F4 A4 C5){ch "D minor 7" txt "ii7 (supertonic)"} | (E4 G4 B4 D5){ch "E minor 7" txt "iii7 (mediant)"} | (F4 A4 C5 E5){ch "F maj7" txt "IVmaj7 (subdominant)"} | (G4 B4 D5 F5){ch "G7" txt "V7 (dominant)"} | (A4 C5 E5 G5){ch "A minor 7" txt "vi7 (submediant)"} | (B4 D5 F5 A5){ch "B dim 7" txt "vii 7 (leading tone)"}
```

**动手试试：**

在键盘上把这些三和弦和七和弦依次弹一遍。

### 视频文字稿

**\[00:00\]** 你们已经听过一些和弦名称了，也就是我们对建立在音阶不同音级上的三和弦的称呼。我们以 F 大调音阶为例。我们已经接触过主和弦，也就是一级和弦；属和弦，也就是五级和弦；还有下属和弦，也就是四级和弦。我们听到，这些都是大三和弦。它们是最常用的三个和弦，事实上，有些音乐完全只用这三个和弦来配和声。

**\[00:58\]** 不过，正如之前简单提到的，自然音阶当然包含七个音。回到开头，每个音上都可以构建一个三和弦。我们会发现，并不是所有三和弦都是大三和弦。我们就沿着音阶往上，逐个来看看。

**\[01:19\]** 首先，还是在 F 大调，我们已经有了建立在音阶第一级上的主和弦。然后是主音上方的。二级和弦叫作上主和弦，因为它比主音高一级。你会听到，这个三和弦是小三和弦，由 G、降 B 和 D 组成。我们要记住，三和弦必须由属于该音阶的音构成。所以它必须是这些音中的某几个。因此这个上主和弦由 G、降 B 和 D 组成。再往上一级，音阶的第三级叫作中音，对应的是我们所说的 iii 级和弦，它的音是 A、C 和 E。下属和弦我们已经知道了，属和弦我们也知道了。下中音和弦，即六级和弦，是另一个小三和弦，这里由 D、F 和 A 组成。你还记得，下中音和弦就是我们讲过的阻碍终止中听到的那个和弦。最后，在 F 大调中，还有建立在音阶第七级上的最后一个三和弦。你会听到它是一个减三和弦，由 E、G 和降 B 组成，这就是七级和弦。那么，我们把 F 大调里的这些和弦从下往上全部弹一遍：一级、二级、三级、四级、五级、六级、七级，再回到一级。

**\[03:20\]** 我们再换一个调试试，这是 C 大调。一、二、三、四、五、六、七，再回到一。

## 6.4. 常见和弦进行

视频：[常见和弦进行](https://media.ed.ac.uk/media/1_ooq7xpda)

#### Ic V7 I 进行

再复习一下——这是 Ic V7 I：

![图：Ic V7 I 进行](images/image89.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks F \ts 4 4
:4 (F4 A4){txt "Ic"} (E4 G4){txt "V7"} :2 (C4 F4){txt "I"}
\staff {score} \clef F4 \ks F
:4 (C3 C4){txt "F maj"} (C3 Bb3 C4){txt "C7"} :2 (F2 A3){txt "F maj"}
```

下面是这个进行在圣诞歌曲《听啊，天使高声唱》（Hark the Herald Angels Sing）中的样子，仍然是 F 大调：

![图：Ic V7 I 进行](images/image90.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks F \ts 4 4
:4 (Bb4 D5){d} :8 (Bb4 D5) :4 (Bb4 D5) (A4 C5) | (G4 Bb4) (F#4 A4) :2 (G4 Bb4) | :4 (E4 G4) :8 (E4 A4) Bb4 :4 (F4{acc forceNatural} C5){d} :8 (C4 F4) | :4 (C4 F4){txt "Ic"} (E4 G4){txt "V"} :2 (C4 F4){txt "I"}
\staff {score} \clef F4 \ks F
\voice :2 (Bb2 D4) (C3 Eb4) | (D3 D4) (G3 D4) | :4 C4 C4 C4{d} :8 A3 | :4 (C3 A3) (C3 C4) :2 (F2 F3 A3)
\voice | | :4 C3 Bb3 A3 F3 |
```

#### iib V7 I 进行

首先，John 弹了 A 小七和弦。在 G 大调中，它是上主和弦 ii，但作为七和弦就是 ii7。接着 John 把它变成第一转位：

![图：iib V7 I 进行](images/image91.png)

```alphatex
\tempo 80
\clef G2 \ks G \ts 4 4
:1 (A3 C4 E4 G4){txt "ii7"} | (C4 E4 G4 A4){txt "ii7b"}
```

下面是这个和弦在 ii7b V I 和弦进行（在爵士乐中也非常常见）中的样子：

![图：iib V7 I 进行](images/image92.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks G \ts 4 4
:4 (E4 G4 A4){txt "iib7"} (D4 F#4 A4){txt "V"} :2 (B3 D4 G4){txt "I"}
\staff {score} \clef F4 \ks G
:4 C3 D3 :2 (G2 G3)
```

### 五度圈（C 大调）

下面是运用五度圈的和弦进行的第一个例子：

（注意，这里同时标出了和弦名称和罗马数字：小写罗马数字表示小三和弦，只有 viio 例外，它表示减三和弦。）下面是在 G 大调中演奏的例子：

![图：五度圈（C 大调）](images/image93.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ts 4 4
:4 (G4 C5 E5){ch "C"} (A4 C5 F5){ch "F"} (F4 B4 D5){ch "B dim"} (G4 B4 E5){ch "E min"} | (E4 A4 C5){ch "A min"} (F4 A4 D5){ch "D min"} (D4 G4 B4){ch "G"} (E4 G4 C5){ch "C"}
\staff {score} \clef F4
:4 C4{txt "I"} F3{txt "IV"} B3{txt "viio"} E3{txt "iii"} | A3{txt "vi"} D3{txt "ii"} G3{txt "V"} C3{txt "I"}
```

![图：五度圈（C 大调）](images/image94.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks G \ts 4 4
:4 (D5 G5 B5){ch "G"} (E5 G5 C6){ch "C"} (C5 F#5 A5){ch "F# dim"} (D5 F#5 B5){ch "B min"} | (B4 E5 G5){ch "E min"} (C5 E5 A5){ch "A min"} (A4 D5 F#5){ch "D"} (B4 D5 G5){ch "G"}
\staff {score} \clef G2 \ks G
:4 G4{txt "I"} C4{txt "IV"} F#4{txt "viio"} B3{txt "iii"} | E4{txt "vi"} A3{txt "ii"} D4{txt "V"} G3{txt "I"}
```

这里有两点需要注意。第一，John 是在相当高的音区演奏这个例子的，所以请注意，下方的谱表也用高音谱号记谱，而不是通常的低音谱号。第二，这个例子（最初由 Richard 编写）再次标出了所有和弦名称。现在它们是在 G 大调中，但罗马数字当然保持不变——这正是罗马数字体系的优点：它不局限于某个特定的调，因此在分析时更加灵活。

**Vivaldi 的例子*（视频 03:55 处）***

这个片段是 A 小调，每个低音都弹两次（低八度重复一次）。低音的顺序是：D、G、C、F、B、E、A。

![图：五度圈（C 大调）](images/image95.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ts 4 4
\voice :4 r :8 r E5 :16 F5 G5 F5 G5 F5 G5 F5 G5 | :8 F5 F5 D5 B4 :16 E5 F5 E5 F5 E5 F5 E5 F5 | :8 E5 E5 C5 A4 :16 D5 E5 D5 E5 D5 E5 D5 E5 | :8 D5 D5 B4 G#4 :2 (A4 C5)
\voice :2 r :8 (C5 D5) (C5 D5) (C5 D5) (C5 D5) | (B4 D5) (B4 D5) B4 B4 (B4 C5) (B4 C5) (B4 C5) (B4 C5) | (A4 C5) (A4 C5) A4 A4 (A4 B4) (A4 B4) (A4 B4) (A4 B4) | (G#4 B4) (G#4 B4) G#4 G#4 :2 E4
\staff {score} \clef F4
:2 r :4 D4 D3 | G3 G2 C4 C3 | F3 F2 B3 B2 | E3 E2 :2 A2
```

**《秋叶》（Autumn Leaves）*（04:33 处演奏）***

![图：五度圈（C 大调）](images/image96.png)

这里的和弦写成全音符，按三度叠置，以便一目了然。但这并不是 John 在视频中演奏（“实现”）它们的方式。

如你所知，很多演奏——尤其是依据主旋律谱（lead sheet）和弦符号、而非完整写定的声部排列进行的演奏——都需要演奏者在演奏过程中即兴处理节奏和转位。

#### 带转位的五度圈

这里第二、第四和第六个和弦是第一转位。注意这样一来低音线条变得更加流畅。

![图：带转位的五度圈](images/image97.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks G \ts 4 4
:4 (D4 G4 B4){txt "I"} (C4 G4 C5){txt "IVb"} (C4 F#4 A4){txt "viidim"} (D4 F#4 B4){txt "iiib"} | (B3 E4 G4){txt "vi"} (A3 E4 A4){txt "iib"} (A3 D4 F#4){txt "V"} (B3 D4 G4){txt "I"}
\staff {score} \clef F4 \ks G
:4 G3 E3 F#3 D3 | E3 C3 D3 G2
```

利用五度圈转调到关系小调（C 大调）

![图：带转位的五度圈](images/image98.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ts 4 4
:4 (G4 C5 E5){ch "C"} (A4 C5 E5){ch "F"} (F4 A4 D5){ch "B dim"} (E4 G#4 D5){ch "E major"} | :2 (E4 A4 C5){ch "A minor"}
\staff {score} \clef F4
:4 C4{txt "I"} F3{txt "IVmaj7"} B3{txt "viio7"} E3{txt "III (really V/vi)"} | :2 A3{txt "vi"}
```

这里五度圈停在关系小调的 A 上。与前面的例子不同的是，第四个和弦不再是 iii（E 小三和弦），而是通过把还原 G 改为升 G，变成了 III（E 大三和弦）。

这个 E 大三和弦是 A 小调的属和弦（V 级和弦）——这有助于营造转调的感觉，而不是沿着五度圈一直绕回 C。

**利用五度圈转到另一个调**

![图：带转位的五度圈](images/image99.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks G \ts 4 4
:4 (G4 C5 E5){ch "C"} (A4 C5 E5){ch "F#ø7"} (F#4 A4 D5){ch "Bm7"} (G4 B4 D5){ch "Em7"} | (E4 A4 C5){ch "Am"} (F#4 A4 C5){ch "D7"} :2 (D4 G4 B4){ch "G"}
\staff {score} \clef F4 \ks G
:4 C4{txt "I or IV"} F#3{txt "vii7"} B3{txt "iii7"} E3{txt "vi7"} | A3{txt "ii"} D3{txt "V7"} :2 G3{txt "I"}
```

在这个例子中，John 从 C 大调转到了 G 大调。设想演奏（仍然）是在 C 大调——在这种情况下，C 是我们的主音，是我们的 I 级和弦。但现在我们想转到 G，那就重新设想一下这个 C。设想我们现在是以 G 大调来思考。这样，C 大三和弦就成了新调 G 大调中的 IV 级和弦——它变成了下属和弦。

**共同和弦**

这有时被称为共同和弦（枢纽和弦）：C 就是共同和弦，它在原调中充当主和弦，在新调中则变成下属和弦。下一个和弦是升 F 半减七和弦。（回想一下，在之前的一讲中，Zack 和 Nikki 演示过（完全）减七和弦与半减七和弦的区别。）重要的是，这个升 F 和弦正把我们带入 G 大调的调性。为什么？因为升 F 这个音在 C 大调中是外来音，但在 G 大调中却有着非常鲜明的身份——它是导音，引导我们的耳朵走向新的主音。从这里开始，就只是 iii7 vi7 ii V7 I 了。（这是爵士乐和锡盘巷（Tin Pan Alley）歌曲中另一个非常流行的和弦序列。）

### 视频文字稿

**\[00:00\]** 在音乐中，我们发现某些和弦模式，也就是我们所说的和弦进行，会频繁地反复出现，尤其是在终止处。我们当然要再提一下最常见的终止式 Ic V I，有时会在倒数第二个和弦上加上属七来加强它。我们听到的是这样的。也就是在属和弦上加一个七音，它能强有力地把音乐拉向主和弦。所以这是一个非常有力的进行，能给终止式带来令人满意的终结感。很多音乐里都能找到它，比如那首著名的圣诞颂歌《听啊，天使高声唱》，是这样的。还有《祝你生日快乐》（Happy Birthday To You），是这样的。这大概就是最常见的和弦进行和终止式了。

我们还经常见到另一种终止进行，它在倒数第三个位置上用了一个不同的和弦：不是 Ic，而是 iib，而且常常加上七音。我们还是用 G 大调。这是 G 大调，二级和弦。上主和弦听起来是这样的。我们给它加上七音，然后把它变成第一转位。也就是把这些音按这个顺序重新排列，这就是我们的倒数第三个和弦。我再弹一遍这个。除了这些以及其他终止进行之外，还有反复出现的和弦模式。我们会遇到和弦模进。

**\[02:22\]** 这些模进中最常见的叫作五度圈，我想之前已经提到过。这是一种非常重要的特定模式。它出现在 18 世纪的音乐中，比如 18 世纪初在威尼斯写作的 Vivaldi 等作曲家的作品里，但也出现在后来各种各样的音乐中。之所以叫五度圈，是因为低音的音型是这样的：从 C 到 F，B 到 E，A 到 D，G 到 C，也就是一路下行五度。如果在 C 大调中，在这些低音上面配上原位和弦，听起来就是这样。我再弹一遍。这是在，同样的东西在 G 大调，G 大调的五度圈，全是原位和弦。现在我们来听听真实的音乐作品。我提到了作曲家 Vivaldi。好，这是 Vivaldi 的一首小作品，出自他的《大协奏曲，作品 3》（*Concerto Grosso, Opus 3*）。他用了五度圈，听起来是这样的。这是那段音乐，再听一遍。在流行歌曲《秋叶》里，你能找到完全相同的和弦模式。同样，所有和弦都是原位。这次我们是在 G 小调。它是这样的。这就是那个五度圈。

**\[05:03\]** 到目前为止，我们听到的五度圈里的和弦都是原位的。但五度圈中有些和弦用第一转位也同样可行。这是 G 大调。还是 G 大调。你在低音中看不到五度的模式，因为有些和弦用了不同的转位，第二、第四和第六个和弦都是第一转位。但和弦是一样的，所以不是 \[音乐\]，而是 \[音乐\]。我再把整段弹一遍。

最后，五度圈有时还被用来转到另一个调。根据你如何安排，确实可以用五度圈来转调。比如说，如果我们在 C 大调，想转到 A 小调，可以这样做。至关重要的升 G 是 A 小调的导音，它把我们拉向 A 小调，而低音中仍然是那个五度圈，再来一次，C 大调转到 A 小调。或者，我们可能想转到 G 大调。那么，我们再从 C 开始。这里的关键在于，第一个五度不是纯五度。它不是 F，不是从 C 到 F，而是从 C 到升 F，这就把我们拉向了 G。好，再来一遍。C 大调转到 G 大调。

## 6.5. 转调

视频：[转调](https://media.ed.ac.uk/playlist/dedicated/74249721/1_q8ktx87g/1_0u9jmfds)

下面是赞美诗《牧人闻信》（While Shepherds Watched Their Flocks by Night）中两种可能的转调方式。

![图：6.5. 转调](images/image100.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks F \ts 4 4
\voice \ac :4 F4 | A4{d} :8 A4 :4 G4 F4 | Bb4 Bb4 A4 G4 | A4 C5 C5 B4{txt "V/V (Gmaj)"} | :2 C5{d txt "V (Cmaj)"} :4 r | \ac :4 F4 | A4{d} :8 A4 :4 G4 F4 | Bb4 Bb4 A4 G4 | A4 C5 C5 B4{txt "V/vi (E maj)"} | :2 C5{d txt "vi (A minor)"} :4 r
\voice :4 C4 | F4{d} :8 F4 :4 E4 D4 | D4 F4 F4 E4 | F4 E4 G4 G4 | :2 E4{d} | :4 C4 | F4{d} :8 F4 :4 E4 D4 | D4 F4 F4 E4 | F4 E4 A4 G#4 | :2 A4{d}
\staff {score} \clef F4 \ks F
\voice :4 A3 | C4{d} :8 C4 :4 C4 A3 | Bb3 D4 C4 C4 | C4 C4 D4 D4 | :2 C4{d} :4 r | A3 | C4{d} :8 C4 :4 C4 A3 | Bb3 D4 C4 C4 | C4 C4 E4 E4 | :2 E4{d} :4 r
\voice :4 F3 | F3{d} :8 F3 :4 C3 D3 | Bb2 Bb2 F3 C3 | F3 A3 G3 G3 | :2 C3{d} | :4 F3 | F3{d} :8 F3 :4 C3 D3 | Bb2 Bb2 F3 C3 | F3 A3 E3 E3 | :2 A3{d}
```

### 副属和弦

这两种方式都用到了“副属和弦”。这样配和声能产生一种效果：我们能获得某种近似完全终止（从 V 到 I 的和弦进行）的体验——但这发生在一个新的调里。通过引入变音记号，也就是半音化的音，来为某个音配和声，我们就能让和声行进的方向偏向一个新的调。

所以，上面这两种方式都把我们带向新的调，离开原来的 F 大调。第一种暗示从原来的 F 大调转到 C 大调。第二种则转向 A 小调。所以，不是：

![图：副属和弦](images/image101.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks G \ts 4 4
:4 (E4 G4 A4){ch "Am7"} (D4 F#4 A4){ch "D"} :2 (B3 D4 G4){ch "G"} | :4 (E4 G4 A4){ch "A7"} (D4 F#4 A4){ch "D"} :2 (B3 D4 G4){ch "G"}
\staff {score} \clef F4 \ks G
:4 C3{txt "ii7"} D3{txt "V"} :2 G2{txt "I"} | :4 C#3{txt "V/V"} D3{txt "V"} :2 G2{txt "I"}
```

![图：副属和弦](images/image101.png)

```alphatex
\track "Piano" \instrument 0
\staff {score} \tempo 80 \clef G2 \ks G \ts 4 4
:4 (E4 G4 A4){ch "Am7"} (D4 F#4 A4){ch "D"} :2 (B3 D4 G4){ch "G"} | :4 (E4 G4 A4){ch "A7"} (D4 F#4 A4){ch "D"} :2 (B3 D4 G4){ch "G"}
\staff {score} \clef F4 \ks G
:4 C3{txt "ii7"} D3{txt "V"} :2 G2{txt "I"} | :4 C#3{txt "V/V"} D3{txt "V"} :2 G2{txt "I"}
```

#### V/V 副属和弦

下面这个例子是 Bach 在康塔塔《晨星何等美丽》（Wie schon leuchtet der Morgenstern，BWV 1）中的用法。

![图：V/V 副属和弦](images/image102.png)

### 视频文字稿

**\[00:00\]** 在讲五度圈的时候，我们讨论过那些可以帮助你转调的五度圈，也就是把音乐带到另一个调，我想再多讲一点这个问题。转调是音乐中一个非常重要的概念，意思是从一个调转到另一个调。如果乐曲始终停留在同一个调上，音乐就会非常乏味，乏味又沉闷。所以我们发现，音乐中经常出现转调，有时甚至非常多。这让音乐保持趣味，也让我们感觉到音乐在向某处行进。

**\[00:41\]** 最常见的转调，也是你常常在乐曲开头不久就能听到的，是转到属调。比如说，一首 F 大调的乐曲，可能在，在它进行不久就转到 C 大调。举例来说，那首著名的圣诞

颂歌《牧人闻信》是这样的。现在我们到了属调 C 大调。如果你真想的话，甚至可以把它转到 A 小调，听起来会是这样。现在听起来稍微勉强一些，也许不那么自然。不过无论如何，这，这说明了转调的概念：转到一个不同的调。

**\[01:41\]** 这些都是相当明确的转调，新调被确立得相当稳固。但我们也会发现很多情况下。只是暗示了某个调。而并没有真正发生转调。我们发现某个调被暗示了出来。同样，这也让音乐更有趣味，让我们感觉音乐在向某处行进。其中最常见的一种涉及一个我们通常称为副属和弦的和弦，一般来说就是属调的属七和弦。你会在乐曲结尾附近见到它，正如我说的，它能让和弦进行更有色彩、更富变化，也能让终止式听起来更有终结感、更令人满意。

**\[02:31\]** 比如说，我们回到前面提到的进行 iib7、V、I，它听起来是这样的。这是 G 大调中的 iib7、V、I。如果我们在低音上做一处改动，把还原 C 改成升 C，听起来就是这样。我们在这里构成的其实是 D 大调的属七和弦。但在这里它并没有进行到 D 大调，只是暗示了 D 大调，然后立刻进行到 G。不过你得到了那一抹额外的色彩。所以它是在暗示一个新的调，而并没有真正转过去。

**\[03:32\]** 很多作曲家都用过这种手法，Bach 就是一个例子。比如众赞歌《晨星何等美丽》（Wie schon leuchter der morgenstern）是这样结束的。他本可以这样结束（这样）。那样听起来也完全没问题，但加上这个副属和弦，就让它更有意思一些。我们暗示了另一个调，但并没有真正转调。副属和弦的另一个例子可以在歌曲《Blackbird》中找到，它是这样结束的。这里我们在 G 大调，倒数第三个和弦就是副属和弦，它同样暗示了 D 大调，但其实立刻又回到了 G。我们再听一遍。

**\[04:55\]** 转到下属调通常出现在乐曲的后半部分，因为它有助于强调回家的感觉。有时作曲家真的转到下属调，有时只是暗示一下。如果我们在 C 大调，下属和弦是 F。下属调的音阶包含降 B 这个音。如果我们想营造已经转到下属调的感觉，降 B 就是一个需要引入的重要音。比如说，如果你在一首 C 大调乐曲的结尾附近，可能会听到这样的音乐。通过引入那个降 B，它是下属调 F 大调音阶中的一个音，而不在 C 大调音阶里。那个降 B 帮助你觉得你，那个降 B 给了你下属调的味道。我们再听一遍这个进行。你会发现这在乐曲结尾附近相当常见，或者只是暗示一下下属调，或者更明显一些。一个著名的例子可以在 Bach 的前奏曲结尾附近听到，就是《平均律钢琴曲集》第一卷（48 首前奏曲与赋格）中的《C 大调前奏曲》（Prelude in C）。他就在接近结尾时引入了降 B，营造出一种暗示 F 大调的感觉，并没有真正转到 F 大调，而是暗示它。由此产生了我们有时所说的“下属倾向”。所以这首曲子结尾的和弦听起来是这样的，再来一次。最后，我们来完整地听一遍《C 大调前奏曲》，用羽管键琴演奏，就像在 Bach 那个时代那样。
