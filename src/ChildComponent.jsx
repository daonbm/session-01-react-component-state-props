import { Component } from "react";

class ChildComponent extends Component {
  render() {
    return (
      <>
        <p>Subject Id: {this.props.id} </p>
        <p>Subject Name: {this.props.subject}</p>
      </>
    );
  }
}

export default ChildComponent;
