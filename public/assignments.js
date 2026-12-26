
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
    const assignments = await request("/api/assignments");

    for (const assignment of assignments) {
      const row = document.createElement("tr");

      const link = document.createElement("a");
      link.href = "/assignments/" + assignment.id;
      link.textContent = assignment.title;
      row.insertCell().appendChild(link);

      row.insertCell().textContent = assignment.deadline;
      row.insertCell().textContent = assignment.status;

      document.querySelector("#assignment-list").appendChild(row);
    }
  }

  // 詳細表示・削除確認
  if (mode === "detail" || mode === "delete") {
    const assignment = await request("/api/assignments/" + id);
    const detail = document.querySelector("#assignment-detail");

    const labels = {
      id: "ID",
      title: "課題名",
      subject: "科目名",
      deadline: "提出期限",
      status: "提出状況",
      description: "課題の詳細"
    };

    for (const key of Object.keys(labels)) {
      const p = document.createElement("p");
      p.textContent = labels[key] + "：" + assignment[key];
      detail.appendChild(p);
    }
  }

  // 新規登録・編集
  if (mode === "create" || mode === "edit") {
    const form = document.querySelector("#assignment-form");

    if (mode === "edit") {
      const assignment = await request("/api/assignments/" + id);

      for (const field of form.querySelectorAll("input, select, textarea")) {
        field.value = assignment[field.name];
      }
    }

    form.addEventListener("submit", async event => {
      event.preventDefault();

      if (mode === "create") {
        await request("/api/assignments", "POST", form);
      } else {
        await request("/api/assignments/" + id, "PUT", form);
      }

      location.href = "/assignments";
    });
  }

  // 削除
  if (mode === "delete") {
    document.querySelector("#delete-button")
      .addEventListener("click", async () => {
        await request("/api/assignments/" + id, "DELETE");
        location.href = "/assignments";
      });
  }
}

main().catch(error => {
  document.querySelector("#error").textContent = error.message;
});
