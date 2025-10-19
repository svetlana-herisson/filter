import React from "react";

export class Toolbar extends React.Component {
  render() {
    const { filters, selected, onSelectFilter } = this.props;

    return (
      <div>
        {filters.map((filter) => (
          <button
            key={filter}
            className={filter === selected ? 'active' : ''}
            onClick={() => onSelectFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
    );
  }
}