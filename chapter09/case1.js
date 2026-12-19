// case1.js —— 外链式脚本
function outerDemo() {
  var input = prompt("请输入密码（123456）", "");
  if (input === "123456") {
    alert("外链式：验证通过！");
  } else {
    alert("外链式：密码错误！");
  }
}