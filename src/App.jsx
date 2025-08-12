import "./App.css";

function App() {
  return (
    <>
      <h1>Vite + React</h1>
      <h1>My First React App</h1>
      <Device gadget="laptop" price="44k"></Device>
      <Device gadget="mobile" price="24k"></Device>
      <Device gadget="watch" price="4k"></Device>
      <Person></Person>
      <Student></Student>
      <Student grade="A" score="88"></Student>
      <Student grade="B" score="78"></Student>
      <Developer></Developer>
      <Programmer></Programmer>
    </>
  );
}

// device function start
// we received props as object
// use props to bangla system
// not recommended to use
function Device(props) {
  console.log(props);
  return (
    <h3>
      this device: {props.gadget} & price: {props.price}
    </h3>
  );
}

// person function start
function Person() {
  const money = 106650;
  const cash = 8888;
  const man1 = {
    name: "sakib",
    age: 36,
  };
  const man2 = {
    name: "tamim",
    age: 37,
  };
  return (
    <div>
      <h3>
        i am {man1.name} with age {man1.age} and taka {money + cash}
      </h3>

      <h3>
        you are {man2.name} with age {man2.age} and taka {money + cash}
      </h3>
    </div>
  );
}

// student function start
// we received props as object
// use props as object destructure
// and we can easily destructure object using es6
// const { grade, score } = { grade: "A", score: "88" };

function Student({ grade = "F", score = 0 }) {
  console.log(grade, score);
  return (
    <div className="student">
      <h3>this is a student</h3>
      <p>grade:{grade}</p>
      <p>score: {score}</p>
    </div>
  );
}

// developer function start
function Developer() {
  const DeveloperStyle = {
    border: "2px solid green",
    margin: "20px",
    padding: "20px",
    borderRadius: "20px",
  };
  return (
    <div style={DeveloperStyle}>
      <h5>devo devo</h5>
      <p>webcoding</p>
    </div>
  );
}

// programmer function start
function Programmer() {
  return (
    <div
      style={{
        border: "2px solid blue",
        margin: "20px",
        padding: "20px",
        borderRadius: "30px",
      }}
    >
      <h4>jr programmer</h4>
      <p>front end js coding</p>
    </div>
  );
}

export default App;
