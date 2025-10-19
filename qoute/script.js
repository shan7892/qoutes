function generate(){
    var qoutes = {
        "― Oscar Wilde ":'"Be yourself everyone else is already taken."',
"― Frank Zappa": '“So many books, so little time.”',
"― Albert Einstein": '“Two things are infinite: the universe and human stupidity and Im not sure about the universe.”',
"― Marcus Tullius Cicero": '“A room without books is like a body without a soul.”'

    }
    var authors = Object.keys(qoutes)
    var author = authors[Math.floor(Math.random()*authors.length)];
    var qoute = qoutes[author];
    document.getElementById("qoute").innerHTML= qoute;
    document.getElementById("author").innerHTML = author;
}