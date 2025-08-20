import  { Component } from 'react'

export default class TableHeader extends Component {
  render() {
    return (
      <div>
        <thead className="bg-gray-100">
            <tr>
                <th className="p-2 border">STT</th>
                <th className="p-2 border"> Ho va ten</th>
                <th className="p-2 border">Ngay sinh</th>
                <th className="p-2 border">Gioi tinh</th>
                <th className="p-2 border">Dia chi</th>
                <th className="p-2 border">Hanh dong</th>
            </tr>
        </thead>
      </div>
    )
  }
}

