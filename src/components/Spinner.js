import React, { Component } from 'react';
import spinnerGif from "./spinner.gif";

export default class Spinner extends Component {
  render() {
    const spinnerStyle = {
      width: '50%', // Adjust this percentage as needed
      maxWidth: '200px', // Maximum size of the spinner
      height: 'auto',
    };

    return (
      <div className='text-center'>
        <img src={spinnerGif} alt="loading" style={spinnerStyle} />
      </div>
    );
  }
}
