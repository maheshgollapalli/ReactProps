import React from "react";

class Counter extends React.Component{
    constructor(){
        super()
        this.state={
            count:0,
            user:"Na"
        }
    }

    change=()=>{
        this.setState({
            user:"Mahesh"
        })
    }

    increase=()=>{
        this.setState({
            count: this.state.count+1
        })
    }

    decrease=()=>{
        if(this.state.count!=0){
            this.setState({
            count: this.state.count-1
        })

        }
    }

    render(){
        return(
            <>
                <h1>Welcome {this.state["user"]}</h1>
                <button onClick={this.change}>Click</button>
                <h2>Count: {this.state["count"]}</h2>
                <button onClick={this.increase}>Increment</button>
                <button onClick={this.decrease}>decrement</button>
                <ChangeColor count={this.state.count} user={this.state.user}/>
            </>
        )
    }

}

class ChangeColor extends React.Component{
    render(){
        return(
            <>
                <h4 style={{color:this.props.count>=5?"green":"red"}}>State changed to {this.props.user}</h4>
            </>
        )
    }
}

export default Counter