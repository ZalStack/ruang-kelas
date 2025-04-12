export default function LevelCard({ title, description, duration, target, index }) {
    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <div className={`h-2 ${getLevelColor(index)}`}></div>
        <div className="p-6">
          <div className="flex items-center mb-4">
            <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${getLevelBgColor(index)}`}>
              <span className="text-white font-bold">{index}</span>
            </span>
            <h3 className="ml-3 text-lg font-bold text-gray-900">{title}</h3>
          </div>
          
          <div className="mb-4">
            <p className="text-gray-500 text-sm mb-1">
              <span className="font-medium">Durasi:</span> {duration}
            </p>
            <p className="text-gray-500 text-sm">
              <span className="font-medium">Target:</span> {target}
            </p>
          </div>
          
          <div className="border-t border-gray-100 pt-4">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Materi Pembelajaran:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              {description.split('\n').map((item, i) => (
                <li key={i} className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }
  
  function getLevelColor(index) {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-purple-500',
      'bg-pink-500',
      'bg-red-500',
      'bg-indigo-500',
      'bg-teal-500'
    ];
    return colors[index - 1] || 'bg-gray-500';
  }
  
  function getLevelBgColor(index) {
    const colors = [
      'bg-blue-100 text-blue-800',
      'bg-green-100 text-green-800',
      'bg-yellow-100 text-yellow-800',
      'bg-purple-100 text-purple-800',
      'bg-pink-100 text-pink-800',
      'bg-red-100 text-red-800',
      'bg-indigo-100 text-indigo-800',
      'bg-teal-100 text-teal-800'
    ];
    return colors[index - 1] || 'bg-gray-100 text-gray-800';
  }