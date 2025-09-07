
const root = ReactDOM.createRoot(document.querySelector("#root"));

const div = React.createElement(
  "div",
  { id: "parents" },
  React.createElement("div",{id:"child"},
    React.createElement('h1',{},"Heading - 1"),
    React.createElement('h2',{},"Heading - 2 "),
    React.createElement('h3',{},"Heading - 3")
  )
);

root.render(div);
