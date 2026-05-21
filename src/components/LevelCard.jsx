export default function LevelCard({ title, subjects, description, duration, target, index }) {
  const colors = [
    { bar: 'bg-blue-500', bg: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-700' },
    { bar: 'bg-green-500', bg: 'bg-green-500', light: 'bg-green-50', text: 'text-green-700' },
    { bar: 'bg-yellow-500', bg: 'bg-yellow-500', light: 'bg-yellow-50', text: 'text-yellow-700' },
    { bar: 'bg-purple-500', bg: 'bg-purple-500', light: 'bg-purple-50', text: 'text-purple-700' },
    { bar: 'bg-pink-500', bg: 'bg-pink-500', light: 'bg-pink-50', text: 'text-pink-700' },
    { bar: 'bg-red-500', bg: 'bg-red-500', light: 'bg-red-50', text: 'text-red-700' },
    { bar: 'bg-indigo-500', bg: 'bg-indigo-500', light: 'bg-indigo-50', text: 'text-indigo-700' },
    { bar: 'bg-teal-500', bg: 'bg-teal-500', light: 'bg-teal-50', text: 'text-teal-700' },
  ];

  const color = colors[(index - 1) % colors.length];

  const subjectColors = {
    'Matematika': 'bg-blue-100 text-blue-700',
    'Fisika': 'bg-purple-100 text-purple-700',
    'Kimia': 'bg-green-100 text-green-700',
  };

  const items = description.split(',').map(s => s.trim()).filter(Boolean);

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 group">
      <div className={`h-2 ${color.bar}`}></div>
      <div className="p-5 sm:p-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${color.bg} text-white font-bold text-sm flex-shrink-0`}>
            {index}
          </span>
          <div>
            <h3 className="font-bold text-gray-900 text-sm sm:text-base">{title}</h3>
            <p className="text-xs text-gray-500">{target}</p>
          </div>
        </div>
        
        {/* Subjects */}
        {subjects && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {subjects.map((subject, i) => (
              <span key={i} className={`text-xs px-2 py-0.5 rounded-full font-medium ${subjectColors[subject] || 'bg-gray-100 text-gray-700'}`}>
                {subject}
              </span>
            ))}
          </div>
        )}

        <p className="text-xs text-gray-500 mb-3">
          <span className="font-medium">Durasi:</span> {duration}
        </p>
        
        {/* Materi */}
        <div className="border-t border-gray-100 pt-4">
          <h4 className="text-xs font-semibold text-gray-700 mb-2 uppercase tracking-wider">Materi</h4>
          <ul className="space-y-1.5">
            {items.slice(0, 5).map((item, i) => (
              <li key={i} className="flex items-start text-xs text-gray-600">
                <span className="text-blue-500 mr-1.5 mt-0.5">•</span>
                <span>{item}</span>
              </li>
            ))}
            {items.length > 5 && (
              <li className="text-xs text-blue-500 font-medium pl-3">
                +{items.length - 5} materi lainnya
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}