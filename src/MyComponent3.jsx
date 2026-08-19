import { Component } from "react";

class MyComponent3 extends Component {
  constructor() {
    super();
    this.state = {
      id: 123,
      name: "Alice",
    };
  }

  changeName = () => {
    this.setState({ id: "456", name: "Bob" });
  };

  render() {
    return (
      <>
        <p>Id is: {this.state.id}</p>
        <p>Name is: {this.state.name}</p>
        <button onClick={this.changeName}>Change Name</button>
      </>
    );
  }
}

export default MyComponent3;
