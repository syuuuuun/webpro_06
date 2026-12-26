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
    const books = await request("/api/books");

    for (const book of books) {
      const row = document.createElement("tr");

      row.insertCell().textContent = book.id;

      const link = document.createElement("a");
      link.href = "/books/" + book.id;
      link.textContent = book.title;
      row.insertCell().appendChild(link);

      row.insertCell().textContent = book.author;

      document.querySelector("#book-list").appendChild(row);
    }
  }

  // 詳細表示・削除確認
  if (mode === "detail" || mode === "delete") {
    const book = await request("/api/books/" + id);
    const detail = document.querySelector("#book-detail");

    const labels = {
      id: "ID",
      title: "書名",
      author: "著者",
      publisher: "出版社",
      isbn: "ISBN",
      year: "出版年"
    };

    for (const key of Object.keys(labels)) {
      const p = document.createElement("p");
      p.textContent = labels[key] + "：" + book[key];
      detail.appendChild(p);
    }
  }

  // 新規登録・編集
  if (mode === "create" || mode === "edit") {
    const form = document.querySelector("#book-form");

    if (mode === "edit") {
      const book = await request("/api/books/" + id);

      for (const field of form.querySelectorAll("input")) {
        field.value = book[field.name];
      }
    }

    form.addEventListener("submit", async event => {
      event.preventDefault();

      if (mode === "create") {
        await request("/api/books", "POST", form);
      } else {
        await request("/api/books/" + id, "PUT", form);
      }

      location.href = "/books";
    });
  }

  // 削除
  if (mode === "delete") {
    document.querySelector("#delete-button")
      .addEventListener("click", async () => {
        await request("/api/books/" + id, "DELETE");
        location.href = "/books";
      });
  }
}

main().catch(error => {
  document.querySelector("#error").textContent = error.message;
});