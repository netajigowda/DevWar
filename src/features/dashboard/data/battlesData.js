export const profileStats = {
  level: 24,
  levelName: 'Code Adept V',
  xpCurrent: 7200,
  xpNext: 10000,
  xpPercentage: 72,
  elo: 1420,
  eloRankName: 'Elite Ranger',
  eloChangeToday: '+27 ELO',
  battlesTotal: 124,
  wins: 84,
  losses: 40,
  winRate: 67.7,
  activeStreak: 5,
  longestStreak: 12,
  globalRank: 128,
  rankPercentile: 'Top 4.8%',
  seasonName: 'Season 1: Zero-Day',
}

export const skillsData = [
  { subject: 'Algorithms', A: 92, B: 85, fullMark: 100 },
  { subject: 'Data Structures', A: 88, B: 90, fullMark: 100 },
  { subject: 'Solve Speed', A: 95, B: 75, fullMark: 100 },
  { subject: 'Optimization', A: 85, B: 80, fullMark: 100 },
  { subject: 'UI / CSS', A: 78, B: 85, fullMark: 100 },
  { subject: 'System Design', A: 72, B: 65, fullMark: 100 },
]

export const generateHeatmapData = () => {
  const weeks = 12
  const days = 7
  const total = weeks * days
  const data = []
  
  // Custom seed to create a realistic distribution of coding activity (values 0-4)
  const activitySeeds = [
    3, 4, 0, 1, 2, 3, 0,
    1, 2, 4, 3, 0, 2, 1,
    0, 0, 3, 2, 4, 1, 3,
    2, 3, 1, 0, 2, 3, 4,
    4, 2, 3, 0, 1, 0, 2,
    3, 1, 4, 2, 3, 0, 1,
    0, 2, 1, 3, 4, 2, 0,
    1, 3, 0, 2, 4, 3, 1,
    2, 4, 3, 1, 0, 2, 3,
    3, 0, 2, 4, 1, 3, 2,
    1, 2, 3, 0, 4, 2, 3,
    4, 3, 1, 2, 0, 3, 4
  ]

  const dayNames = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  
  for (let i = 0; i < total; i++) {
    const weekIndex = Math.floor(i / days)
    const dayIndex = i % days
    
    // Generate dates working backwards from today
    const date = new Date()
    date.setDate(date.getDate() - (total - i))
    
    const count = activitySeeds[i]
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      day: dayNames[dayIndex],
      week: weekIndex,
      count,
      battles: count === 0 ? 0 : Math.round(count * 1.5)
    })
  }
  return data
}

export const recentBattles = [
  {
    id: 'battle-001',
    opponent: 'CodeNinja42',
    opponentAvatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&h=80&fit=crop',
    opponentTitle: 'Cyber Blade IV',
    opponentElo: 1408,
    result: 'Win',
    eloDelta: '+15 ELO',
    eloDeltaValue: 15,
    gameMode: 'Ranked Duel',
    time: '2h ago',
    language: 'javascript',
    languageName: 'JavaScript',
    difficulty: 'Medium',
    challengeName: 'Dynamic Grid Pathfinding',
    userSpeed: '2m 14s',
    opponentSpeed: '4m 32s',
    userAccuracy: 98.5,
    opponentAccuracy: 88.0,
    userTestCases: '15/15',
    opponentTestCases: '11/15',
    userPoints: 480,
    opponentPoints: 310,
    codeSnippet: `function findShortestPath(grid, start, end) {
  // BFS search to find quickest escape path
  const queue = [[...start, 0]];
  const visited = new Set([\`\${start[0]},\${start[1]}\`]);
  
  while (queue.length > 0) {
    const [r, c, dist] = queue.shift();
    if (r === end[0] && c === end[1]) return dist;
    
    // Direction vectors: Right, Down, Left, Up
    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      const key = \`\${nr},\${nc}\`;
      
      // Boundary check & cell weight accessibility (0 = open path)
      if (
        nr >= 0 && nr < grid.length &&
        nc >= 0 && nc < grid[0].length &&
        grid[nr][nc] === 0 &&
        !visited.has(key)
      ) {
        visited.add(key);
        queue.push([nr, nc, dist + 1]);
      }
    }
  }
  return -1; // Unreachable destination
}`
  },
  {
    id: 'battle-002',
    opponent: 'AlgoMaster',
    opponentAvatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=80&h=80&fit=crop',
    opponentTitle: 'Syntax Archon',
    opponentElo: 1455,
    result: 'Loss',
    eloDelta: '-8 ELO',
    eloDeltaValue: -8,
    gameMode: 'Ranked Duel',
    time: '5h ago',
    language: 'python',
    languageName: 'Python 3',
    difficulty: 'Hard',
    challengeName: 'Cyclic Matrix Rotation',
    userSpeed: '6m 40s',
    opponentSpeed: '4m 02s',
    userAccuracy: 80.0,
    opponentAccuracy: 100.0,
    userTestCases: '12/15',
    opponentTestCases: '15/15',
    userPoints: 240,
    opponentPoints: 500,
    codeSnippet: `def rotate_matrix_cyclic(matrix, k):
    # Optimizing cycles before applying brute force rotation
    if not matrix or not matrix[0]:
        return matrix
    
    rows, cols = len(matrix), len(matrix[0])
    layers = min(rows, cols) // 2
    
    for layer in range(layers):
        elements = []
        # Gather outer layer boundary elements
        # Top boundary
        for c in range(layer, cols - layer):
            elements.append(matrix[layer][c])
        # Right boundary
        for r in range(layer + 1, rows - layer):
            elements.append(matrix[r][cols - layer - 1])
        # Bottom boundary
        for c in range(cols - layer - 2, layer - 1, -1):
            elements.append(matrix[rows - layer - 1][c])
        # Left boundary
        for r in range(rows - layer - 2, layer, -1):
            elements.append(matrix[r][layer])
            
        # Rotate elements in 1D array
        shift = k % len(elements)
        rotated = elements[-shift:] + elements[:-shift]
        
        # Write back rotated elements into matrix
        idx = 0
        for c in range(layer, cols - layer):
            matrix[layer][c] = rotated[idx]; idx += 1
        for r in range(layer + 1, rows - layer):
            matrix[r][cols - layer - 1] = rotated[idx]; idx += 1
        for c in range(cols - layer - 2, layer - 1, -1):
            matrix[rows - layer - 1][c] = rotated[idx]; idx += 1
        for r in range(rows - layer - 2, layer, -1):
            matrix[r][layer] = rotated[idx]; idx += 1
            
    return matrix`
  },
  {
    id: 'battle-003',
    opponent: 'ByteRunner',
    opponentAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=80&h=80&fit=crop',
    opponentTitle: 'Rust Compiler v1',
    opponentElo: 1390,
    result: 'Win',
    eloDelta: '+12 ELO',
    eloDeltaValue: 12,
    gameMode: 'Practice Arena',
    time: '1d ago',
    language: 'rust',
    languageName: 'Rust',
    difficulty: 'Easy',
    challengeName: 'Memory Safe Heap Tree Traversal',
    userSpeed: '1m 45s',
    opponentSpeed: '2m 58s',
    userAccuracy: 100.0,
    opponentAccuracy: 95.0,
    userTestCases: '10/10',
    opponentTestCases: '10/10',
    userPoints: 200,
    opponentPoints: 160,
    codeSnippet: `pub fn inorder_traversal(root: Option<Rc<RefCell<TreeNode>>>) -> Vec<i32> {
    let mut res = Vec::new();
    let mut stack = Vec::new();
    let mut curr = root;
    
    // Thread-safe smart reference node traversal
    while curr.is_some() || !stack.is_empty() {
        while let Some(node) = curr {
            curr = node.borrow().left.clone();
            stack.push(node);
        }
        
        if let Some(node) = stack.pop() {
            res.push(node.borrow().val);
            curr = node.borrow().right.clone();
        }
    }
    res
}`
  },
  {
    id: 'battle-004',
    opponent: 'NullPointer',
    opponentAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop',
    opponentTitle: 'Exception Handler',
    opponentElo: 1412,
    result: 'Win',
    eloDelta: '+14 ELO',
    eloDeltaValue: 14,
    gameMode: 'Tournament Semis',
    time: '3d ago',
    language: 'cpp',
    languageName: 'C++ 20',
    difficulty: 'Medium',
    challengeName: 'Concurrent Race-Condition Lock',
    userSpeed: '3m 50s',
    opponentSpeed: '5m 12s',
    userAccuracy: 92.5,
    opponentAccuracy: 70.2,
    userTestCases: '20/20',
    opponentTestCases: '14/20',
    userPoints: 440,
    opponentPoints: 220,
    codeSnippet: `#include <mutex>
#include <thread>
#include <vector>

class ThreadSafeAccount {
private:
    mutable std::mutex accountMutex;
    double accountBalance = 0.0;

public:
    void deposit(double amount) {
        // Lock mutex to prevent race conditions during write
        std::lock_guard<std::mutex> lock(accountMutex);
        accountBalance += amount;
    }

    double getBalance() const {
        // Lock read access in multi-threaded environment
        std::lock_guard<std::mutex> lock(accountMutex);
        return accountBalance;
    }
};`
  }
]

export const leaderboardWeekly = [
  { rank: 1, name: 'MatrixOverlord', title: 'Grandmaster VIII', elo: 1845, preferredLang: 'Rust', winRate: '88.5%', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop' },
  { rank: 2, name: 'SyntaxReaper', title: 'Compiler Elite I', elo: 1792, preferredLang: 'C++', winRate: '84.0%', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop' },
  { rank: 3, name: 'KernelWizard', title: 'System Archon V', elo: 1720, preferredLang: 'Go', winRate: '81.2%', avatar: 'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=80&h=80&fit=crop' },
  { rank: 4, name: 'ByteCommander', title: 'Code Blade I', elo: 1680, preferredLang: 'Python', winRate: '79.5%', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop' },
  { rank: 5, name: 'CodeNinja42', title: 'Cyber Blade IV', elo: 1408, preferredLang: 'JavaScript', winRate: '68.0%', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&h=80&fit=crop' },
]

export const leaderboardAllTime = [
  { rank: 1, name: 'MatrixOverlord', title: 'Grandmaster VIII', elo: 2450, preferredLang: 'Rust', winRate: '92.1%', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop' },
  { rank: 2, name: 'CarbonCop', title: 'Grandmaster III', elo: 2280, preferredLang: 'C++', winRate: '87.5%', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop' },
  { rank: 3, name: 'SyntaxReaper', title: 'Compiler Elite I', elo: 2192, preferredLang: 'C++', winRate: '82.8%', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop' },
  { rank: 4, name: 'Hexadecimal', title: 'Kernel Archon', elo: 2145, preferredLang: 'Assembly', winRate: '80.0%', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop' },
  { rank: 5, name: 'LoopException', title: 'Stack Overlord', elo: 2012, preferredLang: 'Go', winRate: '78.4%', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop' },
]

export const achievementsData = [
  {
    id: 'ach-001',
    name: 'Speed Demon',
    description: 'Solve a Medium or Hard problem under 2 minutes.',
    icon: '⚡',
    progress: 100,
    unlocked: true,
    unlockedAt: 'May 20',
    color: 'text-neon-cyan border-neon-cyan/30 bg-neon-cyan/5 shadow-glow-cyan'
  },
  {
    id: 'ach-002',
    name: 'Recursion Overlord',
    description: 'Solve 10 problems without using standard iterations (loops).',
    icon: '🔄',
    progress: 80,
    unlocked: false,
    color: 'text-neon-purple border-neon-purple/30 bg-neon-purple/5'
  },
  {
    id: 'ach-003',
    name: 'Flawless Execution',
    description: 'Pass 100% of test cases in 5 consecutive Ranked Matches.',
    icon: '🏆',
    progress: 100,
    unlocked: true,
    unlockedAt: 'May 28',
    color: 'text-neon-green border-neon-green/30 bg-neon-green/5 shadow-glow-green'
  },
  {
    id: 'ach-004',
    name: 'Zero-Day Hunter',
    description: 'Identify and resolve an edge case before submitting tests.',
    icon: '🎯',
    progress: 40,
    unlocked: false,
    color: 'text-neon-pink border-neon-pink/30 bg-neon-pink/5'
  }
]
