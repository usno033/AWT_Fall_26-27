"use client";
import {useState, useEffect} from "react";      //Hooks and other imports
import "./basic.css";
//component and JSX

function Header() {
    return <h1>Welcome to React World!</h1>
}

//Props

function CourseCard({name, students} : {name: string, students: number}) {
    return (
        <div>
            <h3>{name}</h3>
            <p>{students} students</p>
            {students >= 40 && <p>Popular Course</p>}
        </div>
    )
}

//State + Event and Effect

function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = "Count " + count;
    },[count])
    return (
        <div>
            <h3>Counter: {count}</h3>
            <button onClick={() => setCount(count + 1)}>+1</button>
            <button onClick={() => setCount(count - 1)}>-1</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <p>{count >= 0 ? "Positive" : "Negative"}</p>
        </div>
    );
}

function CourseList() {
    const [course, setCourse] = useState([
        {id:1, name:"AWT", students: 40},
        {id:2, name:"WT", students: 39},
    ]);

    const [newName, setName] = useState("");
    const [show, setShow] = useState(true);
    const [studentsCount, setStudentsCount] = useState(0);

    function addCourse() {
        if (newName==="") return;

        setCourse([...course, {id:Date.now(), name:newName, students:studentsCount}]);
        setName("");
        setStudentsCount(0);
    }

    return (
        <div className="flex flex-col">
            <h2>Courses({course.length})</h2>
            <div className="flex flex-col items-center p-5 border-2 border-black rounded-md">   
                <input className="w-full" value={newName} onChange={(e) => setName(e.target.value)} placeholder="New Course Name"></input>
                <input className="w-full" value={studentsCount === 0 ? "" : studentsCount} onChange={(e) => setStudentsCount(parseInt(e.target.value) || 0)} placeholder="Number of Students"></input>
                <div className="flex flex-row justify-center mt-5">
                    <button onClick={addCourse} className="rounded-md">Add</button>
                    
                </div>
            </div>
            <button className="rounded-md mt-5 w-xs flex mx-auto items-center justify-center" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
            {show && course.map((c) => <CourseCard key={c.id} name={c.name} students={c.students}/>)}
        </div>
    )
}

export default function ReactBasicPage() {
    return (
        <main>
            <Header />
            <Counter />
            <CourseList />
        </main>
    )
}