import { Component } from 'react'

export default class FormatName extends Component {
  render() {
    function formatName(user) {
        return user.firstName + ' ' + user.lastName;
    }
    return (
      <div>
        <div>Ho va ten: {formatName(user)}</div>
      </div>
    )
  }
}
const user = {
    firstName: 'Nguyen Van',
    lastName: 'Nam'
};

