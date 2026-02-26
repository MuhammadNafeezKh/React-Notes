import React from 'react';

class NoteSearch extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      keyword: ''
    };
    this.onSearchChangeHandler = this.onSearchChangeHandler.bind(this);
  }

  onSearchChangeHandler(event) {
    const keyword = event.target.value;
    this.setState({ keyword });
    this.props.onSearch(keyword);
}

  render() {
    return (
      <div className="note-search" data-testid="note-search">
        <input
          type="text"
          className="note-search__input"
          placeholder="Cari catatan..."
          value={this.state.keyword}
          onChange={this.onSearchChangeHandler}
          data-testid="note-search-input"
        />
      </div>
    );
  }
}

export default NoteSearch;