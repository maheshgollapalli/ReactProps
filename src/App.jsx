import React from "react"

class Parent extends React.Component{
  constructor(){
    super()
    this.state={user:"default"}
  }

  changeState=()=>{
    this.setState({user:"Mahesh"})
  }

  render(){
    return(
      <>
        <h1>Welocme Mr.{this.state.user}</h1>
        <button onClick={this.changeState}>Click</button>
        <Child data={this.state.user}/>
      </>
    )
  }
}
class Child extends React.Component{
  render(){
    return(
      <h3>Switched to {this.props.data}</h3>
    )
  }
}

export default Parent;