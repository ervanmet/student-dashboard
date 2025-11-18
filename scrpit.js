
//fetch the student data from the JSON file or url
//think of it as js way of saying "Go!!! bring this file/data to me!!!"
//A promise is like a box that will eventually contain the data your requested 
fetch('student.json')
    .then(response => response.json())
    .then( data => {
        //data is an array of student objects 
        //we have the real data from student.json stored inside the variable data
        //"students" : [
       //{"name": "Ruhaul", "major": "Computer Science", "grade": 95},
       //{"name": "Anita", "major": "Mathematics", "grade": 88},
      //{"name": "Sunil", "major": "Physics", "grade": 92},
      //{"name": "Priya", "major": "Chemistry", "grade": 85}
      //}
      // We can now go to inside 'data.student' to access the list of students.
      

    //find a placeholder in our html where we want to put student info
    //here we are storing the location in varible called container 
   const container = document.getElementById('student-list');

   data.students.forEach ( student => {

//for every student, we create a new <p> paragraph element 

    const p = document.createElement('p');

    p.textContent =  `${student.name}  (${student.major}), -Grade: ${student.grade}`;

     container.appendChild(p);
   
   })

   })
   .catch (error => console.error( `error: `,error));