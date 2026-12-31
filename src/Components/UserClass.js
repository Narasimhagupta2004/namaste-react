import React from "react"
class UserClass extends React.Component{
    constructor(props) {
        super(props);
        this.state = {
            count : 0
        }
        console.log(`child constructor`)
    }

    componentDidMount() {
        console.log(`child component did mount`);
    }

    componentDidUpdate() {
        console.log(`child component update`)
    }
    
    
    render() {
        console.log(`child render`)
        const { name, city } = this.props;
        const {count,count2} = this.state
        return (
            <div>
                {/* <h1>{this.props.name}</h1> */}
                <h2>count : {count}</h2>
                <button
                    onClick={() => {
                        this.setState({
                            count : this.state.count +1
                        })
                    }}
                >Increase Count</button>
                <h1>{ name}</h1>
                <h2>{ city}</h2>
            </div>
        )
    }

}

export default UserClass