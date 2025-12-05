class Publication { 
    constructor(title, year) { 
        this.title = title;
        this.year = year;
    }

    static type = 'General Publication'; 

    static isRecent(publicationYear) { 
        return publicationYear > 2020;
    }
}

console.log(Publication.type); 
console.log(Publication.isRecent(2022));
console.log(Publication.isRecent(2019));

class Magazine extends Publication { 
    constructor(title, year, issue) {
        super(title, year); 
        this.issue = issue; 
        this.#isDigital = false;
    }

    getYearInfo() {
        return `Рік: ${this.year}`; 
    }

    #isDigital; 

    get digitalStatus() {
        return this.#isDigital;
    }

    set setDigital(value) { 
        this.#isDigital = value; 
    }
}

const mag = new Magazine('Tech Today', 2023, 15);
console.log('Початковий статус:', mag.digitalStatus); 
mag.setDigital = true; 
console.log('Новий статус:', mag.digitalStatus); 

class Newspaper extends Magazine { 
    getYearInfo() {
        const baseInfo = super.getYearInfo();
        return baseInfo + " (видається щоденно).";
    }
}

const dailyNews = new Newspaper('Daily Herald', 2024, 1); 
console.log(dailyNews.getYearInfo());

const objA = new Publication('Article', 2021);
const objB = new Magazine('Science Weekly', 2023, 10);

console.log('objA instanceof Publication:', objA instanceof Publication); 
console.log('objB instanceof Magazine:', objB instanceof Magazine);     
console.log('objB instanceof Publication:', objB instanceof Publication); 
