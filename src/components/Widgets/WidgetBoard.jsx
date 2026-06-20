import SectionTitle from '../Common/SectionTitle.jsx';
import WidgetCard from './WidgetCard.jsx';

function WidgetBoard({ widgets, onRemoveWidget }) {
  return (
    <section>
      <SectionTitle title="내 위젯" />
      <div className="grid grid-cols-2 gap-3">
        {widgets.map((widget, index) => (
          <div key={widget.id} className={index === 0 ? 'col-span-2' : ''}>
            <WidgetCard
              {...widget}
              onRemove={
                widget.removable ? () => onRemoveWidget(widget.id) : undefined
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default WidgetBoard;
