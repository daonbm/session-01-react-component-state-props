import { Component } from "react";

class MyComponent4 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      color: "blue",
    };
  }

  changeColor = () => {
    this.setState({ color: "green" });
  };

  componentWillMount() {
    console.log("componentWillMount() được gọi nè!");
  }

  componentWillUpdate() {
    console.log("componentWillUpdate() được gọi nè!");
  }

  componentWillUnmount() {
    console.log("componentWillUnmount() được gọi nè!");
  }

  render() {
    return (
      <div>
        <div
          style={{
            backgroundColor: this.state.color,
            marginTop: 20,
            paddingTop: 20,
            width: 500,
            height: 80,
            margin: "auto",
          }}
        />
        <button onClick={this.changeColor}>Change Color</button>
      </div>
    );
  }

  componentDidMount() {
    console.log("componentDidMount() được gọi nè!");
  }

  componentDidUpdate() {
    console.log("componentDidUpdate() được gọi nè!");
  }
}

export default MyComponent4;
