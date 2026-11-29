import './index.css'

import {Component} from 'react'

class RandomNumberGenerator extends Component {
  state = {count: 0}

  randomNumber = () => {
    const newrandomNumber = Math.ceil(Math.random() * 100)
    this.setState({count: newrandomNumber})
  }

  render() {
    const {count} = this.state

    return (
      <div className="bgcontainer">
        <div className="cardcontainer">
          <h1>Random Number</h1>
          <p>Generate a random number in the range of 0 to 100</p>
          <button type="button" onClick={this.randomNumber}>
            Generate
          </button>
          <p>{count}</p>
        </div>
      </div>
    )
  }
}

export default RandomNumberGenerator
