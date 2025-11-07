import React, { Component } from 'react';

export default class NewsItem extends Component {
  render() {
    const { title, description, imageUrl, newsUrl, author, date, source } = this.props;
    return (
      <div className="card h-100 shadow-sm custom-card">
        <div className="position-relative custom-card-image">
          <img
            src={imageUrl}
            alt="news"
            className="card-img-top"
          />
        </div>

        <div className="card-body d-flex flex-column">
          <h5 className="card-title custom-title">{title}</h5>
          <p className="card-text custom-description">{description}</p>

          <div className="mt-auto custom-footer">
            <p>By {author || 'Unknown'}</p>
            <p>{new Date(date).toLocaleDateString()}</p>
            <span className="badge bg-danger">Source: {source || 'Unknown Source'}</span>
          </div>

          <a
            href={newsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-danger custom-btn mt-2"
          >
            Read More
          </a>
        </div>
      </div>
    );
  }
}
