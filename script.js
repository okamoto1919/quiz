function checkAnswer(answer) {
  const result = document.getElementById("result");

  if (answer === "東京") {
    result.textContent = "正解！🎉";
    result.style.color = "green";
  } else {
    result.textContent = "不正解…";
    result.style.color = "red";
  }
}
