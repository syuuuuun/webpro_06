"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];
//本の部分
let books = [
  {
    id: 1,
    title: "書名",
    author: "著者名",
    publisher: "出版社名",
    isbn: "ISBN",
    year: 2020
  }
];
//gameの部分
let games = [
  {
    id: 1,
    title: "作品名",
    developer: "開発会社名",
    platform: "対応機種",
    genre: "ジャンル",
    releaseDate: "2025-01-01"
  }
];


// 一覧取得
app.get("/api/games", (req, res) => {
  res.json(games);
});

// 詳細取得
app.get("/api/games/:id", (req, res) => {
  const id = Number(req.params.id);
  const game = games.find(g => g.id === id);

  if (!game) {
    return res.status(404).json({ error: "ゲーム作品が見つかりません" });
  }

  res.json(game);
});

// 次に登録するゲームのID
let nextGameId = Math.max(0, ...games.map(g => g.id)) + 1;

// 新規登録
app.post("/api/games", (req, res) => {
  const game = {
    id: nextGameId++,
    title: req.body.title,
    developer: req.body.developer,
    platform: req.body.platform,
    genre: req.body.genre,
    releaseDate: req.body.releaseDate
  };

  games.push(game);
  res.status(201).json(game);
});

// 更新
app.put("/api/games/:id", (req, res) => {
  const id = Number(req.params.id);
  const game = games.find(g => g.id === id);

  if (!game) {
    return res.status(404).json({ error: "ゲーム作品が見つかりません" });
  }

  game.title = req.body.title;
  game.developer = req.body.developer;
  game.platform = req.body.platform;
  game.genre = req.body.genre;
  game.releaseDate = req.body.releaseDate;

  res.json(game);
});

// 削除
app.delete("/api/games/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = games.findIndex(g => g.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "ゲーム作品が見つかりません" });
  }

  games.splice(index, 1);
  res.json({ message: "削除しました" });
});

// 一覧画面
app.get("/games", (req, res) => {
  res.render("games", { mode: "list", id: "" });
});

// 新規登録画面
app.get("/games/create", (req, res) => {
  res.render("games", { mode: "create", id: "" });
});

// 編集画面
app.get("/games/edit/:id", (req, res) => {
  res.render("games", { mode: "edit", id: req.params.id });
});

// 削除確認画面
app.get("/games/delete/:id", (req, res) => {
  res.render("games", { mode: "delete", id: req.params.id });
});

// 詳細画面
app.get("/games/:id", (req, res) => {
  res.render("games", { mode: "detail", id: req.params.id });
});

//課題管理の部分
let assignments = [
  {
    id: 1,
    title: "課題名",
    subject: "科目名",
    deadline: "2026-12-27T23:59",
    status: "未提出",
    description: "課題の詳細"
  }
];
// 一覧取得
app.get("/api/assignments", (req, res) => {
  res.json(assignments);
});

// 詳細取得
app.get("/api/assignments/:id", (req, res) => {
  const id = Number(req.params.id);
  const assignment = assignments.find(a => a.id === id);

  if (!assignment) {
    return res.status(404).json({ error: "課題が見つかりません" });
  }

  res.json(assignment);
});

// 次に登録する課題のID
let nextAssignmentId = Math.max(0, ...assignments.map(a => a.id)) + 1;

// 新規登録
app.post("/api/assignments", (req, res) => {
  const assignment = {
    id: nextAssignmentId++,
    title: req.body.title,
    subject: req.body.subject,
    deadline: req.body.deadline,
    status: req.body.status,
    description: req.body.description
  };

  assignments.push(assignment);
  res.status(201).json(assignment);
});

// 更新
app.put("/api/assignments/:id", (req, res) => {
  const id = Number(req.params.id);
  const assignment = assignments.find(a => a.id === id);

  if (!assignment) {
    return res.status(404).json({ error: "課題が見つかりません" });
  }

  assignment.title = req.body.title;
  assignment.subject = req.body.subject;
  assignment.deadline = req.body.deadline;
  assignment.status = req.body.status;
  assignment.description = req.body.description;

  res.json(assignment);
});

// 削除
app.delete("/api/assignments/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = assignments.findIndex(a => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "課題が見つかりません" });
  }

  assignments.splice(index, 1);
  res.json({ message: "削除しました" });
});

// 一覧画面
app.get("/assignments", (req, res) => {
  res.render("assignments", { mode: "list", id: "" });
});

// 新規登録画面
app.get("/assignments/create", (req, res) => {
  res.render("assignments", { mode: "create", id: "" });
});

// 編集画面
app.get("/assignments/edit/:id", (req, res) => {
  res.render("assignments", { mode: "edit", id: req.params.id });
});

// 削除確認画面
app.get("/assignments/delete/:id", (req, res) => {
  res.render("assignments", { mode: "delete", id: req.params.id });
});

// 詳細画面
app.get("/assignments/:id", (req, res) => {
  res.render("assignments", { mode: "detail", id: req.params.id });
});

 // 一覧取得
app.get("/api/books", (req, res) => {
  res.json(books);
});

// 詳細取得
app.get("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "本が見つかりません" });
  }

  res.json(book);
});

// 次に登録する本のID
let nextBookId = Math.max(0, ...books.map(b => b.id)) + 1;

// 新規登録
app.post("/api/books", (req, res) => {
  const book = {
    id: nextBookId++,
    title: req.body.title,
    author: req.body.author,
    publisher: req.body.publisher,
    isbn: req.body.isbn,
    year: Number(req.body.year)
  };

  books.push(book);
  res.status(201).json(book);
});

// 更新
app.put("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find(b => b.id === id);

  if (!book) {
    return res.status(404).json({ error: "本が見つかりません" });
  }

  book.title = req.body.title;
  book.author = req.body.author;
  book.publisher = req.body.publisher;
  book.isbn = req.body.isbn;
  book.year = Number(req.body.year);

  res.json(book);
});

// 削除
app.delete("/api/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex(b => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "本が見つかりません" });
  }

  books.splice(index, 1);
  res.json({ message: "削除しました" });
});




// 蔵書一覧画面
app.get("/books", (req, res) => {
  res.render("books", { mode: "list", id: "" });
});

// 新規登録画面
app.get("/books/create", (req, res) => {
  res.render("books", { mode: "create", id: "" });
});

// 編集画面
app.get("/books/edit/:id", (req, res) => {
  res.render("books", { mode: "edit", id: req.params.id });
});

// 削除確認画面
app.get("/books/delete/:id", (req, res) => {
  res.render("books", { mode: "delete", id: req.params.id });
});

// 詳細画面
app.get("/books/:id", (req, res) => {
  res.render("books", { mode: "detail", id: req.params.id });
});
app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  // ここ変えたよ：スライド8の表形式のテンプレートで一覧を表示する。
  res.render('db2', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  // ここ変えたよ：登録後は、追加した駅を含む一覧画面を返す。
  res.render('db2', { data: station });
});

// ここ変えたよ：スライド9の詳細表示用データを追加した。
// stationとは別の配列なので、上の入力フォームで追加した駅はここには入らない。
let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

// ここ変えたよ：スライド9の、駅名から詳細画面へ進める一覧を追加した。
app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// ここ変えたよ：URLの番号をreq.paramsで受け取り、その位置の駅を表示する。
// 配列の位置は0から始まるので、/keiyo2/1は八丁堀駅（id:2）になる。
app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {data: detail} );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));


app.get("/", (req, res) => {
  res.render("top");
});