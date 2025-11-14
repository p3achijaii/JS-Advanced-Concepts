//URL of the API
const apiURL = 'https://jsonplaceholder.typicode.com/users'

let displayData = [];


//Fetch data using async/await and arrow functions
const fetchData = async () => {
    try {
        const response = await fetch(apiURL);
        const data = await response.json();

        //using map, destructuring, and spread operator to process data
        displayData = data.map(({name, email, phone, website, company}) =>({
            name,
            email,
            phone,
            website,
            company: company.name
        }));

        renderUsers(displayData);

        //Now call getEmail after data is populated
        getEmail('Sincere@april.biz')
        .then(message => console.log(message))
        .catch(error => console.error(error));

        //call exampleArrayManipulation to manipulate array data
        exampleArrayManipulation();
    }catch (error){
        console.error('Error fetching data: ', error);
    }
};

//Function to render data in the HTML
const renderUsers = (users) => {
    const userList = document.getElementById('user-list');
    userList.innerHTML = '';

    //using forEach and destructuring
    users.forEach(({name, email, phone, website, company}) =>{
        const userCard = document.createElement('div');
        userCard.classList.add('user-card');
        userCard.innerHTML = `
        <strong>${name}</strong><br>
        Email: ${email}<br>
        Phone: ${phone}<br>
        Website: <a href="http://${website}" target="_blank"> ${website}</a><br>
        Company: ${company}
        `;
        userList.appendChild(userCard);
    });
};

//Promise function to get user details by email 
const getEmail = (email) => {
    return new Promise((resolve, reject) => {
    //using filter to find users with matching email
    const user = displayData.find(user => user.email === email);
    if(user) {
        resolve(`User found: ${user.name}, Company: ${user.company}`);
    } else {
        reject('User not found');
    }
});
};

//using spread operator to combine user data
const getContactInfo = (...users) => {
    return users.map(({name, phone, email}) => ({
        name,
        contactInfo: `Phone: ${phone}, Email: ${email}`
    })
    );
};

//Example usage of map, reduce, and filter
const exampleArrayManipulation = () => {

    //Filters users with company names containing 'Romaguera'
    const filteredUsers = displayData.filter(user =>
        user.company. includes(`Romaguera`));

    //Use map to get only the user names
    const userNames = filteredUsers.map(user => user.name);

    //Reduce to count total users in the filtered list
    const totalUsers = filteredUsers.reduce((count) => count + 1, 0);

    console.log(`Filtered User Names: ${userNames.join(',')}`);
    console.log(`Total Users in Filtered List: ${totalUsers}`)
};


//initialise fetch data
fetchData();