let user = document.querySelector("#user"), //input
  add = document.querySelector("#add"), // +
  taskBoard = document.querySelector("#taskBoard"); //화면에 출력
let taskList = []; //입력한 내용을 배열에 추가
let img = document.querySelector(".bg1");
let completeAll = document.querySelector("#completeAll");
let deleteAll = document.querySelector("#deleteAll");
let tabs = document.querySelectorAll(".tabs li");
let mode = "all";
let filterList = []; // 진행중, 끝남이면 배열에 넣음
let list = []; //

//+버튼을 클릭하면
add.addEventListener("click", () => {
  //   console.log("add");
  if (user.value == "") {
    alert("일정을 입력해주세요");
    return;
  }
  let task = {
    id: Date.now(), //삭제하기 위한 일련번호
    taskContent: user.value, //입력한 내용
    isComplete: false, //task-done클래스를 붙이기 위함
  };
  taskList.push(task); //입력하는 내용이 한개가 아니고 여러개라서 배열에 담음
  //   console.log(taskList);

  filter();
  user.value = "";
});

//화면에 출력하는 함수
//taskList에 입력한 값이 들어있음
function render() {
  //   console.log("render");

  //화면 초기화
  taskBoard.innerHTML = "";

  if (mode == "all") {
    list = taskList;
  } else {
    list = filterList;
  }

  list.forEach((task) => {
    // console.log(task);

    let card = `<div class="task">
            <div class="${task.isComplete ? "task-done" : ""}">${task.taskContent}</div>
            <div>
              <button onclick = "complete(${task.id})">완료</button>
              <button onclick = "deleteTask(${task.id}) " >삭제</button>
            </div>
          </div>`;
    taskBoard.innerHTML += card; //전에 입력한 것도 출력하려면 누적
  });

  if ($("#container section").is(":hidden") || taskList.length === 0) {
    img.src = "img/background1.png";
  } else if (taskList.every((task) => task.isComplete)) {
    img.src = "img/background3.png";
  } else {
    img.src = "img/background2.png";
  }
  if (taskList.length > 0) {
    completeAll.style.display = "inline-block";
    deleteAll.style.display = "inline-block";
  } else {
    completeAll.style.display = "none";
    deleteAll.style.display = "none";
  }
}

/*delete를 누르면 삭제됨*/
function deleteTask(id) {
  //   console.log("delete");
  taskList = taskList.filter((task) => {
    return task.id != id; //task.id와 id가 같지 않으면 taskList에 다시 넣음
  });
  filter();
}

/*check를 누르면 task-done클래스를 넣어서 취소선을 만듦*/
function complete(id) {
  //   console.log(id);
  taskList.forEach((task) => {
    if (task.id == id) {
      task.isComplete = !task.isComplete;
    }
  });
  filter();
}

/*completeAll*/
completeAll.addEventListener("click", () => {
  taskList.forEach((task) => {
    task.isComplete = true;
  });
  filter();
});

/*deleteAll */
deleteAll.addEventListener("click", () => {
  taskList = []; //모든 일정 삭제
  filter(); //화면 출력
});
/*탭 클릭 */
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // console.log(tab);

    filter(tab);
    tabs.forEach((tab) => {
      tab.classList.remove("on");
    });
    tab.classList.add("on");
  });
});
function filter(tab) {
  //   console.log(tab.id);
  //   console.log(tab);
  if (tab) {
    mode = tab.id;
  }

  filterList = [];
  if (mode == "all") {
    //   console.log("모두")
    render();
  } else if (mode == "going") {
    // console.log("진행중")
    taskList.forEach((task) => {
      if (task.isComplete == false) {
        filterList.push(task);
      }
    });

    render();
  } else {
    // console.log("끝남");

    taskList.forEach((task) => {
      if (task.isComplete == true) {
        filterList.push(task);
      }
    });
    render();
  }
}

$(function () {
  $(".open button").on("click", function () {
    $("#container").show();
    render();
  });
  $(".close button").on("click", function () {
    $("#container").hide();
    render();
  });
});
