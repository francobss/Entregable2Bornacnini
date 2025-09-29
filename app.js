class book {
    constructor(id, name, state){
        this.id = id;
        this.name = name;
        this.state = state;
    }
}

class booksList {
    constructor(){
        this.books = [];
    }

    // agregamos un nuevo libro al listado
    addBooks(newBook){
        this.books.push(newBook)
    }

    // guardamos el listado en el localstorage
    saveInlocalStorage(){
        localStorage.setItem("books", JSON.stringify(this.books))
    }

    // Traemos el listado de libros y verificamos que tenga libros
    getBooksLocalStorage(){
        const booksInStorage = localStorage.getItem("books")

        if(booksInStorage){
            this.books = JSON.parse(booksInStorage)
            return this.books
        }else{
            console.log("No existen libros")
            return []
        }
    }

    // Metodo para editar estado del libro
    editBook(id,updateBook){
        const bookEdit = this.books.find((book) => book.id === id)
        if(bookEdit){
            bookEdit.state = updateBook;
        }else{
            alert("libro no encontrado")
        }
    }
}


// obtenemos los datos del formulario
const form = document.getElementById("formBook")
// traemos los contenedores de estados
const pending = document.getElementById("statePending")
const inProgress = document.getElementById("stateInprogress")
const read = document.getElementById("stateRead")
//Creamos la lista de libros
const myBooksList = new booksList()
const booksInLocal = myBooksList.getBooksLocalStorage()
let bookId = 1;

form.addEventListener("submit", (e) => {
    e.preventDefault();

    // obtenemos los valores
    const nameBook = document.getElementById("nameBook").value;
    const stateBook = document.getElementById("stateBook").value;
    // creamos un libro nuevo
    const newBook = new book(bookId++, nameBook, stateBook)

    myBooksList.addBooks(newBook)
    myBooksList.saveInlocalStorage()
    // renderizamos los book con funcion
    renderBook(newBook)
    
    // reseteamos el form
    form.reset()
})

const renderBook = ((book) => {
    const bookDiv = document.createElement("div")
    
    console.log(book)

    // seteamos el id
    bookDiv.dataset.id = book.id;

    bookDiv.innerHTML = `
        <div>
            <p>${book.name}</p>
            <p>${book.state}</p>
            <input list="state-BookEdit" id="stateBook_edit" name="stateBook_edit" />

            <datalist id="state-BookEdit">
                <option value="En progreso"></option>
                <option value="Leido"></option>
            </datalist>
            <button>cambiar estado</button>
        </div>
    `

    const inputEdit = bookDiv.querySelector("input");

    // editamos el estado del libro
    bookDiv.querySelector("button").addEventListener("click", () => {
        const newState = inputEdit.value;
        myBooksList.editBook(book.id, newState)
        myBooksList.saveInlocalStorage();
    })

    // condicion para verificar el estado del libro
    if(book.state === "Pendiente"){
        pending.appendChild(bookDiv);
    }else if(book.state === "En progreso"){
        inProgress.appendChild(bookDiv);
    }else{
        read.appendChild(bookDiv);
    }
})

if(booksInLocal){
    booksInLocal.map((bookLocal) => {
        renderBook(bookLocal)
    })
}