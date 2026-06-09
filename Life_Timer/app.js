const icon = document.getElementById("settingIcon");
const content = document.getElementById("settingContent");
const initial = document.getElementById("initialText");
const after = document.getElementById("afterDob");
const button = document.getElementById("dobButton");
const input = document.getElementById("dobInput");
const year = document.getElementById("year");
const month = document.getElementById("month");
const day = document.getElementById("day");
const hour = document.getElementById("hour");
const minute = document.getElementById("min");
const seconds = document.getElementById("sec");

let isDOB = false;
const toggleDOB = () => {
  if (isDOB) {
    content.classList.add("hide");
  } else {
    content.classList.remove("hide");
  }
  isDOB = !isDOB;
};
const makeTwoDigit = (num) => {
  return num > 9 ? num : `0${num}`;
};

const localGetter = () => {};

const updateAge = () => {
  const currentDate = new Date();
  const birthDate = new Date(input.value);
  const diffMs = currentDate - birthDate;
  const presentYear = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365.25));
  const presentMonth = Math.floor(
    (diffMs % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44)
  );
  const presentDay = Math.floor(
    (diffMs % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24)
  );
  const presentHour = Math.floor(
    (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const presentMin = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  const presentSec = Math.floor((diffMs % (1000 * 60)) / 1000);
  year.innerText = makeTwoDigit(presentYear);
  console.log(presentYear);
  month.innerText = makeTwoDigit(presentMonth);
  day.innerText = makeTwoDigit(presentDay);
  hour.innerText = makeTwoDigit(presentHour);
  minute.innerText = makeTwoDigit(presentMin);
  seconds.innerText = makeTwoDigit(presentSec);
};
const setDOB = () => {
  const dateString = input.value;
  dobValue = dateString ? new Date(dateString) : null;
  console.log(dobValue);
  if (dobValue) {
    initial.classList.add("hide");
    after.classList.remove("hide");
    setInterval(() => updateAge(), 1000);
  } else {
    initial.classList.remove("hide");
    after.classList.add("hide");
  }
};
let rotated = false;

icon.addEventListener("click", () => {
  rotated = !rotated;
  icon.style.transform = rotated ? "rotate(45deg)" : "rotate(0deg)";
});

icon.addEventListener("click", toggleDOB);
button.addEventListener("click", setDOB);
