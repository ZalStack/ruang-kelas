export default function LevelCard({ title, subjects, description, duration, target, index }) {
    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
        <div className={`h-2 ${getLevelColor(index)}`}></div>
        <div className="p-6">
          <div className="flex items-center mb-4">
            <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${getLevelBgColor(index)} text-white font-bold`}>
              {index}
            </span>
            <div className="ml-3">
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <p className="text-sm text-gray-500">{target}</p>
            </div>
          </div>
          
          {/* Mata Pelajaran */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {subjects?.map((subject, i) => (
              <span key={i} className={`text-xs px-2 py-0.5 rounded-full ${getSubjectColor(subject)}`}>
                {subject}
              </span>
            ))}
          </div>

          <p className="text-gray-500 text-sm mb-3">
            <span className="font-medium">Durasi:</span> {duration}
          </p>
          
          <div className="border-t border-gray-100 pt-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Materi:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {description.split('\n').slice(0, 6).map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-2 text-blue-500">•</span>
                  <span>{item}</span>
                </li>
              ))}
              {description.split('\n').length > 6 && (
                <li className="text-blue-500 text-xs mt-1">+{description.split('\n').length - 6} materi lainnya</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    );
  }
  
  function getLevelColor(index) {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500',
      'bg-pink-500', 'bg-red-500', 'bg-indigo-500', 'bg-teal-500'
    ];
    return colors[index - 1] || 'bg-gray-500';
  }
  
  function getLevelBgColor(index) {
    const colors = [
      'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500',
      'bg-pink-500', 'bg-red-500', 'bg-indigo-500', 'bg-teal-500'
    ];
    return colors[index - 1] || 'bg-gray-500';
  }

  function getSubjectColor(subject) {
    switch(subject) {
      case 'Matematika': return 'bg-blue-100 text-blue-700';
      case 'Fisika': return 'bg-purple-100 text-purple-700';
      case 'Kimia': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  }