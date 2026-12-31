import User from "./User"
import UserClass from "./UserClass"
import React from 'react'

class About extends React.Component{

    constructor(props) {
        super(props);
        console.log('parent constructor');
    }

    componentDidMount() {
        console.log(`parent component did mount`);
    }

    componentDidUpdate() {
        console.log(`parent updation trigger`);
    }
    render() {
        console.log(`render method`)
        return (
            <div>
                <h1>This is about page</h1>
                <UserClass name={'narasimha from class'} city={'banglore'} />
            </div>
        )
    }

}

// const About = () => {
//     return (
//         <div>
//             <h1>This is about us page</h1>
            
//             <UserClass name={'narasimha from class'} city={'vishakapatnam'} />
//         </div>
//     )
    
// }
export default About