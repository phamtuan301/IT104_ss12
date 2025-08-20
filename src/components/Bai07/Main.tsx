import  { Component } from 'react'

export default class Main extends Component {
  render() {
    return (
      <main style={{ padding: '20px', flex: 1, backgroundColor: '#f2c5c5ff' }}>
        {Array.from({ length: 16 }).map ((_, index)=> (
            <div key={index} style={{ width: '100px', height: '100px', backgroundColor: '#f0f0f0', margin: '10px', display: 'inline-block' }}>
                Item {index + 1}
            </div>
            ))}
      </main>
    )
  }
}
