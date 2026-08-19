import { Component } from "react";
import ChildComponent from "./ChildComponent";

class ParentComponent extends Component {
  render() {
    return (
      <>
        <h2>Props Demo</h2>
        <ChildComponent id={123} subject={"ReactJS"} />
      </>
    );
  }
}

export default ParentComponent;
