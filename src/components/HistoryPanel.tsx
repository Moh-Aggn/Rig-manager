import { X, Clock, User, MoveHorizontal, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface HistoryEntry {
  id: string;
  type: 'move' | 'create' | 'update' | 'delete';
  timestamp: string;
  user: string;
  description: string;
  details?: string;
  well?: string;
  gain?: number;
  fromPosition?: number;
  toPosition?: number;
}

interface HistoryPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

// Example history data with performance metrics
const historyData: HistoryEntry[] = [
  {
    id: '1',
    type: 'move',
    timestamp: '2025-01-15 14:32:15',
    user: 'John Smith',
    description: 'Moved job card from position #03 to #01',
    details: 'Rig: RIG01 | Team: Alpha',
    well: 'Well A-01',
    gain: 125000,
    fromPosition: 3,
    toPosition: 1
  },
  {
    id: '2',
    type: 'update',
    timestamp: '2025-01-15 13:18:42',
    user: 'Sarah Johnson',
    description: 'Updated status labels for "Well B-05"',
    details: 'Changed "Safety" from red to green',
    well: 'Well B-05'
  },
  {
    id: '3',
    type: 'move',
    timestamp: '2025-01-15 11:45:30',
    user: 'Mike Davis',
    description: 'Moved job card from position #07 to #04',
    details: 'Rig: RIG03 | Team: Delta',
    well: 'Well C-12',
    gain: 98000,
    fromPosition: 7,
    toPosition: 4
  },
  {
    id: '4',
    type: 'create',
    timestamp: '2025-01-15 10:22:18',
    user: 'Emily Brown',
    description: 'Created new job card "Well D-08"',
    details: 'Job Type: Workover | Producer: ABC Corp | Rig: RIG02',
    well: 'Well D-08'
  },
  {
    id: '5',
    type: 'move',
    timestamp: '2025-01-15 09:55:07',
    user: 'John Smith',
    description: 'Moved job card from position #05 to #02',
    details: 'Rig: RIG01 | Team: Alpha',
    well: 'Well E-03',
    gain: 142000,
    fromPosition: 5,
    toPosition: 2
  },
  {
    id: '6',
    type: 'update',
    timestamp: '2025-01-15 09:12:33',
    user: 'David Wilson',
    description: 'Updated production values for "Well A-01"',
    details: 'Expected: 250 BOPD | Current: 245 BOPD',
    well: 'Well A-01'
  },
  {
    id: '7',
    type: 'delete',
    timestamp: '2025-01-14 16:40:22',
    user: 'Sarah Johnson',
    description: 'Deleted job card "Well F-11"',
    details: 'Reason: Project cancelled',
    well: 'Well F-11'
  },
  {
    id: '8',
    type: 'move',
    timestamp: '2025-01-14 15:28:15',
    user: 'Mike Davis',
    description: 'Moved job card from position #08 to #06',
    details: 'Rig: RIG04 | Team: Gamma',
    well: 'Well G-09',
    gain: 87000,
    fromPosition: 8,
    toPosition: 6
  },
  {
    id: '9',
    type: 'create',
    timestamp: '2025-01-14 14:55:48',
    user: 'Emily Brown',
    description: 'Created new job card "Well H-14"',
    details: 'Job Type: Installation | Producer: XYZ Inc | Rig: RIG03',
    well: 'Well H-14'
  },
  {
    id: '10',
    type: 'update',
    timestamp: '2025-01-14 13:20:11',
    user: 'John Smith',
    description: 'Updated date range for "Well C-12"',
    details: 'New range: Jan 20 - Feb 5, 2025',
    well: 'Well C-12'
  },
  {
    id: '11',
    type: 'move',
    timestamp: '2025-01-14 11:45:55',
    user: 'David Wilson',
    description: 'Moved job card from position #02 to #05',
    details: 'Rig: RIG02 | Team: Beta',
    well: 'Well B-05',
    gain: 76000,
    fromPosition: 2,
    toPosition: 5
  },
  {
    id: '12',
    type: 'update',
    timestamp: '2025-01-14 10:08:27',
    user: 'Sarah Johnson',
    description: 'Updated equipment tags for "Well D-08"',
    details: 'Added: BOP, Removed: XMAS',
    well: 'Well D-08'
  }
];

export function HistoryPanel({ isOpen, onClose }: HistoryPanelProps) {
  const getTypeIcon = (type: HistoryEntry['type']) => {
    switch (type) {
      case 'move':
        return <MoveHorizontal className="w-4 h-4 text-blue-600" />;
      case 'create':
        return <span className="text-green-600 text-sm font-bold">+</span>;
      case 'update':
        return <span className="text-orange-600 text-sm font-bold">↻</span>;
      case 'delete':
        return <span className="text-red-600 text-sm font-bold">−</span>;
    }
  };

  const getTypeColor = (type: HistoryEntry['type']) => {
    switch (type) {
      case 'move':
        return 'bg-blue-50 border-blue-200';
      case 'create':
        return 'bg-green-50 border-green-200';
      case 'update':
        return 'bg-orange-50 border-orange-200';
      case 'delete':
        return 'bg-red-50 border-red-200';
    }
  };

  // Calculate performance metrics
  const movesWithGains = historyData.filter(entry => entry.type === 'move' && entry.gain);
  const totalGain = movesWithGains.reduce((sum, entry) => sum + (entry.gain || 0), 0);
  const avgGain = movesWithGains.length > 0 ? totalGain / movesWithGains.length : 0;

  // Chart data for movements
  const chartData = movesWithGains.slice(0, 5).reverse().map(entry => ({
    well: entry.well?.replace('Well ', ''),
    gain: (entry.gain || 0) / 1000,
  }));

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-30 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-[480px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-gray-700" />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Change History</h2>
              <p className="text-sm text-gray-500">All changes to the Kanban board</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* History List */}
        <div className="overflow-y-auto h-[calc(100%-88px)] p-6">
          {/* Performance Summary */}
          {movesWithGains.length > 0 && (
            <div className="mb-4 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-3 border border-blue-200">
              <h3 className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                Movement Performance
              </h3>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <div className="bg-white rounded-md p-2 border border-gray-200">
                  <p className="text-[9px] text-gray-500 uppercase mb-0.5">Total Gain</p>
                  <p className="text-base font-semibold text-green-700">${(totalGain / 1000).toFixed(0)}K</p>
                </div>
                <div className="bg-white rounded-md p-2 border border-gray-200">
                  <p className="text-[9px] text-gray-500 uppercase mb-0.5">Avg per Move</p>
                  <p className="text-base font-semibold text-blue-700">${(avgGain / 1000).toFixed(0)}K</p>
                </div>
              </div>

              {/* Chart */}
              <div className="bg-white rounded-md p-2 border border-gray-200">
                <p className="text-[9px] text-gray-500 uppercase mb-1.5">Recent Movements</p>
                <ResponsiveContainer width="100%" height={100}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                    <XAxis 
                      dataKey="well" 
                      tick={{ fontSize: 9 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis 
                      tick={{ fontSize: 9 }}
                      tickLine={false}
                      axisLine={false}
                      width={30}
                    />
                    <Tooltip 
                      formatter={(value) => [`$${value}K`, 'Gain']}
                      contentStyle={{ fontSize: 11, borderRadius: 6, padding: '4px 8px' }}
                    />
                    <Bar 
                      dataKey="gain" 
                      fill="#0060a9" 
                      radius={[3, 3, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {historyData.map((entry) => (
              <div
                key={entry.id}
                className={`border rounded-lg p-4 ${getTypeColor(entry.type)}`}
              >
                {/* Header */}
                <div className="flex items-start gap-3 mb-2">
                  <div className="mt-1">
                    {getTypeIcon(entry.type)}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 mb-1">
                      {entry.description}
                    </p>
                    
                    {/* Well Information */}
                    {entry.well && (
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs bg-white px-2 py-1 rounded border border-gray-300 font-medium text-blue-700">
                          {entry.well}
                        </span>
                        {entry.gain && (
                          <span className="text-xs bg-green-50 px-2 py-1 rounded border border-green-300 font-medium text-green-700 flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            ${(entry.gain / 1000).toFixed(0)}K
                          </span>
                        )}
                      </div>
                    )}
                    
                    {entry.details && (
                      <p className="text-xs text-gray-600 mb-2">
                        {entry.details}
                      </p>
                    )}
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{entry.user}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{entry.timestamp}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {historyData.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <Clock className="w-12 h-12 text-gray-300 mb-3" />
              <p className="text-gray-500">No history available</p>
              <p className="text-sm text-gray-400 mt-1">
                Changes will appear here once you start working
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}