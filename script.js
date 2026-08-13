




    // Fill the grid with boxes
    const grid = document.querySelector('.grid');
    const cols = Math.floor(window.innerWidth / 50);
    const rows = Math.floor(window.innerHeight / 50);
    const totalBoxes = cols * rows;
    for (let i = 0; i < totalBoxes; i++) {
      const box = document.createElement('div');
      box.className = 'box';
      grid.appendChild(box);
    }




function saveTopic(id) {
  const topics = [
    "AI Revolution - 500 likes - 200 comments - Trending",
    "SpaceX Launch - 1k likes - 300 comments - Latest",
    "Neon HUD Design - 250 likes - 100 comments - Trending"
  ];

  const el = document.getElementById(id);
  if (!el) return;
  el.innerText = topics[Math.floor(Math.random() * topics.length)];
}

function unsaveTopic(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerText = "No topic saved!";
}









    // let topics = [
    //   "AI Revolution - 500 likes - 200 comments - Trending",
    //   "SpaceX Launch - 1k likes - 300 comments - Latest",
    //   "Neon HUD Design - 250 likes - 100 comments - Trending"
    // ];

    // let currentIndex = 0;

    // function saveTopic() {
    //   document.getElementById("searchInfo").innerText = topics[currentIndex];
    //   currentIndex = (currentIndex + 1) % topics.length;
    // }

    // function unsaveTopic() {
    //   document.getElementById("searchInfo").innerText = "No topic saved!";
    // }






    
    // Example To-do array
    // let todos = ["Finish project", "Review code", "Drink water", "Take a break"];
    // let todoList = document.getElementById("todoList");
    // todos.forEach(task => {
    //   let li = document.createElement("li");
    //   li.textContent = task;
    //   todoList.appendChild(li);
    // });






// 1st card boxes js

//  const buttons = document.querySelectorAll('.option-btn');

//     buttons.forEach(button => {
//       button.addEventListener('click', () => {
//         const parent = button.parentElement;
//         const allButtons = parent.querySelectorAll('.option-btn');

//         // Remove selected class from both buttons
//         allButtons.forEach(btn => btn.classList.remove('selected'));

//         // Add selected class to clicked one
//         button.classList.add('selected');
//       });
//     });



  // const optionButtons = document.querySelectorAll('.option-btn');

  // optionButtons.forEach(button => {
  //   button.addEventListener('click', () => {
  //     const parent = button.closest('.card2');
  //     const allButtons = parent.querySelectorAll('.option-btn');

  //     allButtons.forEach(btn => btn.classList.remove('selected'));
  //     button.classList.add('selected');
  //   });
  // });

  
  document.addEventListener('DOMContentLoaded', () => {
    const optionButtons = document.querySelectorAll('.option-btn');

    optionButtons.forEach(button => {
      button.addEventListener('click', () => {
        const parent = button.closest('.card2');
        const allButtons = parent.querySelectorAll('.option-btn');

        allButtons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
      });
    });
  });








