```mermaid
stateDiagram-v2
    [*] --> トップページ
    トップページ --> 一覧画面
    一覧画面 --> トップページ:トップへ戻る
    一覧画面 --> 詳細表示:名前をクリック
    詳細表示 --> 編集画面:編集
    編集画面 --> 一覧画面:更新
    詳細表示 --> 削除確認画面:削除
    削除確認画面 --> 一覧画面:削除
    詳細表示 --> 一覧画面:戻る

    一覧画面 --> 新規登録画面:追加
    新規登録画面 --> 一覧画面:更新
```



## HTTPメソッドとリソース名

### 蔵書情報管理システム

| 機能 | HTTPメソッド | リソース名 |
| --- | --- | --- |
| 一覧画面 | GET | /books |
| 詳細画面 | GET | /books/:id |
| 新規登録画面 | GET | /books/create |
| 編集画面 | GET | /books/edit/:id |
| 削除確認画面 | GET | /books/delete/:id |
| 一覧取得 | GET | /api/books |
| 詳細取得 | GET | /api/books/:id |
| 新規登録処理 | POST | /api/books |
| 更新処理 | PUT | /api/books/:id |
| 削除処理 | DELETE | /api/books/:id |

### ゲーム作品情報管理システム

| 機能 | HTTPメソッド | リソース名 |
| --- | --- | --- |
| 一覧画面 | GET | /games |
| 詳細画面 | GET | /games/:id |
| 新規登録画面 | GET | /games/create |
| 編集画面 | GET | /games/edit/:id |
| 削除確認画面 | GET | /games/delete/:id |
| 一覧取得 | GET | /api/games |
| 詳細取得 | GET | /api/games/:id |
| 新規登録処理 | POST | /api/games |
| 更新処理 | PUT | /api/games/:id |
| 削除処理 | DELETE | /api/games/:id |

### 課題期限管理システム

| 機能 | HTTPメソッド | リソース名 |
| --- | --- | --- |
| 一覧画面 | GET | /assignments |
| 詳細画面 | GET | /assignments/:id |
| 新規登録画面 | GET | /assignments/create |
| 編集画面 | GET | /assignments/edit/:id |
| 削除確認画面 | GET | /assignments/delete/:id |
| 一覧取得 | GET | /api/assignments |
| 詳細取得 | GET | /api/assignments/:id |
| 新規登録処理 | POST | /api/assignments |
| 更新処理 | PUT | /api/assignments/:id |
| 削除処理 | DELETE | /api/assignments/:id |