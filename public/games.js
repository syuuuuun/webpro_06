
"use strict";

const mode = document.body.dataset.mode;
const id = document.body.dataset.id;

async function request(url, method = "GET", form = null) {
  const options = { method: method };

  if (form) {
    options.body = new URLSearchParams(new FormData(form));
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("通信に失敗しました");
  }

  return response.json();
}

async function main() {

  // 一覧表示
  if (mode === "list") {
    const games = await request("/api/games");

    for (const game of games) {
      const row = document.createElement("tr");

      row.insertCell().textContent = game.id;

      const link = document.createElement("a");
      link.href = "/games/" + game.id;
      link.textContent = game.title;
      row.insertCell().appendChild(link);

      row.insertCell().textContent = game.platform;

      document.querySelector("#game-list").appendChild(row);
    }
  }

  // 詳細表示・削除確認
  if (mode === "detail" || mode === "delete") {
    const game = await request("/api/games/" + id);
    const detail = document.querySelector("#game-detail");

    const labels = {
      id: "ID",
      title: "作品名",
      developer: "開発会社",
      platform: "対応機種",
      genre: "ジャンル",
      releaseDate: "発売日"
    };

    for (const key of Object.keys(labels)) {
      const p = document.createElement("p");
      p.textContent = labels[key] + "：" + game[key];
      detail.appendChild(p);
    }
  }

  // 新規登録・編集
  if (mode === "create" || mode === "edit") {
    const form = document.querySelector("#game-form");

    if (mode === "edit") {
      const game = await request("/api/games/" + id);

      for (const field of form.querySelectorAll("input")) {
        field.value = game[field.name];
      }
    }

    form.addEventListener("submit", async event => {
      event.preventDefault();

      if (mode === "create") {
        await request("/api/games", "POST", form);
      } else {
        await request("/api/games/" + id, "PUT", form);
      }

      location.href = "/games";
    });
  }

  // 削除
  if (mode === "delete") {
    document.querySelector("#delete-button")
      .addEventListener("click", async () => {
        await request("/api/games/" + id, "DELETE");
        location.href = "/games";
      });
  }
}

main().catch(error => {
  document.querySelector("#error").textContent = error.message;
});
