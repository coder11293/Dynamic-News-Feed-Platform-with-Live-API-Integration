
import React, { Component } from "react";
import NewsItem from "./Newsitem";
import newsjpg from "./news.jpg";
import Spinner from "./Spinner";
import "./News.css"; 

export default class News extends Component {
  static defaultProps = {
    country: "us",
    category: "general",
    pageSize: 10,
    title: "News",
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      totalResults: 0,
      page: 1,
      buttonLoading: false,
      loading: true,
      error: null,
    };
  }

  componentDidMount() {
    this.fetchArticles();
  }

  generateUrl = (page) => {
    return `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=${this.props.apiKey}&page=${page}&pageSize=${this.props.pageSize}`;
  };

  fetchArticles = async () => {
    this.setState({ loading: true, error: null });
    try {
      let url = this.generateUrl(this.state.page);
      let data = await fetch(url);
      let parsedData = await data.json();
      if (parsedData.status === "ok") {
        this.setState({
          articles: parsedData.articles,
          totalResults: parsedData.totalResults,
          loading: false,
        });
      } else {
        throw new Error("Error fetching articles");
      }
    } catch (error) {
      this.setState({ error: error.message, loading: false });
    }
  };

  fetchMoreData = async () => {
    this.setState({ buttonLoading: true, error: null });
    try {
      let url = this.generateUrl(this.state.page + 1);
      let data = await fetch(url);
      let parsedData = await data.json();
      if (parsedData.status === "ok") {
        this.setState((prevState) => ({
          page: prevState.page + 1,
          articles: [...prevState.articles, ...parsedData.articles],
          totalResults: parsedData.totalResults,
          buttonLoading: false,
        }));
      } else {
        throw new Error("Error fetching more articles");
      }
    } catch (error) {
      this.setState({ error: error.message, buttonLoading: false });
    }

    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  };

  render() {
    return (
      <>
        <div
          id="carouselExampleCaptions"
          className="container carousel slide custom-carousel"
          data-bs-ride="carousel"
        >
          <div className="carousel-indicators">
            {this.state.articles.slice(0, 5).map((element, index) => {
              return (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#carouselExampleCaptions"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                  aria-current={index === 0 ? "true" : "false"}
                  aria-label={`Slide ${index + 1}`}
                />
              );
            })}
          </div>
          <div className="carousel-inner">
            {this.state.articles.slice(0, 5).map((element, index) => {
              return (
                <div
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                  key={index}
                  data-bs-interval="2000"
                >
                  <img
                    src={element.urlToImage ? element.urlToImage : newsjpg}
                    className="d-block w-100 carousel-image"
                    alt="news-slide"
                  />
                  <div className="carousel-caption d-none d-md-block text-bg-dark p-3">
                    <h5>{element.title || "No Title Available"}</h5>
                    <p>{element.description || "No Description Available"}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="visually-hidden">Next</span>
          </button>
        </div>

        <h1 className="text-center custom-heading mt-4">
          Top {this.props.title} Headlines
        </h1>

        {this.state.loading && <Spinner />}

        {this.state.error && <p className="text-danger text-center">{this.state.error}</p>}

        <div className="container mt-4">
          <div className="row">
            {this.state.articles.map((element) => (
              <div className="col-md-4" key={element.url}>
                <NewsItem
                  title={element.title}
                  description={element.description}
                  imageUrl={element.urlToImage || newsjpg}
                  newsUrl={element.url}
                  author={element.author}
                  date={element.publishedAt}
                  source={element.source.name}
                />
              </div>
            ))}
          </div>
          {this.state.articles.length < this.state.totalResults && (
            <div className="text-center my-4">
              <button
                className="btn btn-danger custom-btn"
                onClick={this.fetchMoreData}
                disabled={this.state.buttonLoading}
              >
                {this.state.buttonLoading ? (
                  <div className="spinner-border text-white" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                ) : (
                  "View More"
                )}
              </button>
            </div>
          )}
        </div>
      </>
    );
  }
}
