let addBtn = document.getElementById("add-btn");// + that creates files,books and chs
let options = document.querySelector(".menu-items");//the options that the + sign shows
let fileBtn = document.getElementById("file");//creates alone chs
let editor = document.getElementById("editor");// thetext area
let title = document.getElementById("title");// title for file,foler, or book
let writingArea = document.getElementById("writing-area");
let homePg = document.getElementById("home");//home page
let menu = document.getElementById("menu");//container fir + btn,options,editor and title
let navBar = document.getElementById("nav");//container for all the items in nav bar
let navPanel = document.getElementById("nav-panel");//container for home btn and book title
let fileNumber = 1;//to keep track of the number of files created
let homeBtn = document.getElementById("home-pg");//goes back to home page from editor
let burger = document.getElementById("nav-btn");//shows and hides nav bar
let bookBtn = document.getElementById("book");//creates book
let createBtn = document.getElementById("create-btn");//created book after giving it a title
let popUp = document.querySelector(".pop-up");// pop up that shows when creating a book
let chapters = [];//to create infinite ch
let currentChapter = null;//to keep track of the ch user is currently editing
let bookNumber = 1;//to keep track of the number of books created
let books = [];//to create infinite books
let bookTitle = document.getElementById("book-title");//to give book a title
let currentBook = null;//to keep track of the book user is currently editing
let bookHeader = document.querySelector(".book-header");// book title that shows in the nav bar
let folderBtn = document.getElementById("folder");//creates folders
let createFileBtn = document.getElementById("create-file");
let currentLocation = "home";//to keep track of where the user is currently located for the + to appear
let navAdd = document.getElementById("nav-add");// + button inside nav bar


function optionsDisplay () { //the menu that the + sign addBtn) shows
    if (currentLocation === "home") {
        folderBtn.style.display = "block";
        bookBtn.style.display = "block";
        fileBtn.style.display = "block";
    } else if (currentLocation === "standaloneCh") {
        folderBtn.style.display = "none";
        bookBtn.style.display = "none";
        fileBtn.style.display = "block";
    } else if (currentLocation === "insideBook") {
        folderBtn.style.display = "block";
        bookBtn.style.display = "none";
        fileBtn.style.display = "block";
    }
}


options.style.display = "none"

addBtn.addEventListener("click", function() { //hides and shows menu of home page + btn
    optionsDisplay();
    if (options.style.display === "none") {
        options.style.display = "flex";
    } else {
        options.style.display = "none";
    }
});


navAdd.addEventListener("click", function() { //hides and shows menu of nav + btn
    optionsDisplay();
    if (options.style.display === "none") {
        options.style.display = "flex";
    } else {
        options.style.display = "none";
    }
});


fileBtn.addEventListener("click", function() { //creates standalone files
    currentLocation = "standaloneCh";
    showBurger();
    title.value = "";
    editor.value = "";
    title.style.display = "block";
    editor.style.display = "block";
    writingArea.style.display = "flex";
    navBar.style.display = "flex";
    homePg.style.display = "none";
    createNewFile();
});


createFileBtn.addEventListener("click", function() {
    popUp.style.display = "none";
    options.style.display = "none";
    fileBtn.click();
});


bookBtn.addEventListener("click", function() { //options on what to create inside a book
    popUp.style.display = "flex";
});


function createNewFile () { // Creating a file to managing it in the nav bar and editor for chapters
    let chapter = {
        title: title.value || "Untitled " + fileNumber,
        content: ""
    };
    storeChapter(chapter);
    let chapterIndex = getCurrentChapters().length - 1;
    let chBtn = document.createElement("button");
    navPanel.append(chBtn);
    chBtn.textContent = chapter.title;
    chBtn.className = "chapter-btn";
    currentChapter = chapterIndex; //shows what ch user is currently editing
    loadChapter();

    chBtn.addEventListener("click", function clickingChs () {
        saveChapter();
        currentChapter = chapterIndex; //assigns a permanent index to ch to help in loading the correct contents
        loadChapter();
    });

    fileNumber++
}


function storeChapter(chapter) {//stores ch in a book array or ch array
    if (currentBook === null) {
        chapters.push(chapter);
    }
    else {
        books[currentBook].chapters.push(chapter)
    }
}


homeBtn.addEventListener("click",function() { //switches from editor to home
    saveChapter();
    burger.style.display = "none";
    title.style.display = "none";
    editor.style.display = "none";
    writingArea.style.display = "none";
    homePg.style.display = "flex";
    navBar.style.display = "none";
    menu.style.display = "flex";
    popUp.style.display = "none";
    currentBook = null;
    currentLocation = "home";

    if (options.style.display === "none") {
        options.style.display = "flex";
    } else {
        options.style.display = "none";
    }
});


function showBurger () { //to help and show burger
    burger.style.display = "block";
}


burger.addEventListener("click", function chapterChange () { //hides and shows burger
    showBurger();
    if (navPanel.style.display === "none") {
        navPanel.style.display = "flex";
    } else {
        navPanel.style.display = "none";
    }

    if (navPanel.style.display === "flex") {
        burger.style.width = "300px";
        burger.style.background = "#070915";
    } else {
        burger.style.width = "45px";
        burger.style.background = "transparent";
    }
});


function saveChapter () { //saves the ch progress
    let currentChapters = getCurrentChapters();
    if (currentChapter === null || !currentChapters[currentChapter]) return;
    currentChapters[currentChapter].title = title.value;
    currentChapters[currentChapter].content = editor.value;
}


function loadChapter () { //loads progress when switching chs
    let currentChapters = getCurrentChapters();
    if (currentChapter === null || !currentChapters[currentChapter]) return;
    title.value = currentChapters[currentChapter].title;
    editor.value = currentChapters[currentChapter].content;
}


createBtn.addEventListener("click",function openBookEditor () { //gives book a title and opens editor after creating it
    createNewBook();
    bookTitle.value = "";
    showBurger();
    title.style.display = "block";
    editor.style.display = "block";
    writingArea.style.display = "flex";
    navBar.style.display = "flex";
    homePg.style.display = "none";
    popUp.style.display = "none";
    options.style.display = "none";
});


function createNewBook () { //creates a book 
    clearChapterButtons();
    let book = {
        title: bookTitle.value.trim() || "Untitled Book " + bookNumber,
        chapters: [],
        folders: []
    }
    books.push(book);
    bookNumber++
    currentBook = books.length - 1
    currentLocation = "insideBook";
    bookHeader.textContent = books[currentBook].title
}
