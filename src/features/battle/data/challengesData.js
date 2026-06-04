export const challenges = [
  {
    id: 'challenge-pathfinding',
    name: 'Dynamic Grid Pathfinding',
    difficulty: 'Medium',
    points: 480,
    category: 'Algorithms',
    timeLimit: 120, // 2 minutes optimal
    description: `You are given an \`m x n\` grid representing a combat network. Cells marked with \`0\` represent safe paths, while cells marked with \`1\` represent firewalls or active obstacles. 

Find the shortest path distance from a starting cell \`[startX, startY]\` to a target cell \`[endX, endY]\`. You can only move in 4 cardinal directions (Up, Down, Left, Right). 

If the destination is unreachable, return \`-1\`.`,
    constraints: [
      'grid.length == m',
      'grid[i].length == n',
      '1 <= m, n <= 100',
      'grid[i][j] is 0 or 1',
      'start and end coordinates are within bounds'
    ],
    examples: [
      {
        id: 1,
        input: `grid = [[0,0,0],[1,1,0],[0,0,0]], start = [0,0], end = [2,0]`,
        output: `6`,
        explanation: 'One optimal path is (0,0) -> (0,1) -> (0,2) -> (1,2) -> (2,2) -> (2,1) -> (2,0).'
      },
      {
        id: 2,
        input: `grid = [[0,1],[1,0]], start = [0,0], end = [1,1]`,
        output: `-1`,
        explanation: 'The destination is blocked off by firewalls and cannot be reached.'
      }
    ],
    testCases: [
      { input: { grid: [[0,0,0],[1,1,0],[0,0,0]], start: [0,0], end: [2,0] }, expected: 6, isPublic: true },
      { input: { grid: [[0,1],[1,0]], start: [0,0], end: [1,1] }, expected: -1, isPublic: true },
      { input: { grid: [[0,0,0,0],[0,1,1,0],[0,0,0,0]], start: [0,0], end: [2,3] }, expected: 5, isPublic: false },
      { input: { grid: [[0,0],[0,0]], start: [0,0], end: [1,1] }, expected: 2, isPublic: false },
      { input: { grid: [[0]], start: [0,0], end: [0,0] }, expected: 0, isPublic: false }
    ],
    templateCode: {
      javascript: `function findShortestPath(grid, start, end) {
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
}`,
      python: `def find_shortest_path(grid, start, end):
    # Implement BFS search to find quickest path
    from collections import deque
    queue = deque([(start[0], start[1], 0)])
    visited = {(start[0], start[1])}
    
    while queue:
        r, c, dist = queue.popleft()
        if r == end[0] and c == end[1]:
            return dist
            
        for dr, dc in [(0, 1), (1, 0), (0, -1), (-1, 0)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] == 0:
                if (nr, nc) not in visited:
                    visited.add((nr, nc))
                    queue.append((nr, nc, dist + 1))
    return -1`,
      rust: `pub fn find_shortest_path(grid: Vec<Vec<i32>>, start: Vec<i32>, end: Vec<i32>) -> i32 {
    use std::collections::VecDeque;
    use std::collections::HashSet;
    
    let mut queue = VecDeque::new();
    queue.push_back((start[0], start[1], 0));
    
    let mut visited = HashSet::new();
    visited.insert((start[0], start[1]));
    
    while let Some((r, c, dist)) = queue.pop_front() {
        if r == end[0] && c == end[1] {
            return dist;
        }
        
        for (dr, dc) in &[(0, 1), (1, 0), (0, -1), (-1, 0)] {
            let nr = r + dr;
            let nc = c + dc;
            if nr >= 0 && nr < grid.len() as i32 && nc >= 0 && nc < grid[0].len() as i32 {
                if grid[nr as usize][nc as usize] == 0 && visited.insert((nr, nc)) {
                    queue.push_back((nr, nc, dist + 1));
                }
            }
        }
    }
    -1
}`,
      cpp: `#include <vector>
#include <queue>
#include <set>

class ShortestPathFinder {
public:
    int findShortestPath(std::vector<std::vector<int>>& grid, std::vector<int>& start, std::vector<int>& end) {
        std::queue<std::vector<int>> q;
        q.push({start[0], start[1], 0});
        
        std::set<std::pair<int, int>> visited;
        visited.insert({start[0], start[1]});
        
        while (!q.empty()) {
            auto curr = q.front();
            q.pop();
            
            int r = curr[0];
            int c = curr[1];
            int dist = curr[2];
            
            if (r == end[0] && c == end[1]) return dist;
            
            int dr[] = {0, 1, 0, -1};
            int dc[] = {1, 0, -1, 0};
            
            for (int i = 0; i < 4; i++) {
                int nr = r + dr[i];
                int nc = c + dc[i];
                
                if (nr >= 0 && nr < grid.size() && nc >= 0 && nc < grid[0].size()) {
                    if (grid[nr][nc] == 0 && visited.insert({nr, nc}).second) {
                        q.push({nr, nc, dist + 1});
                    }
                }
            }
        }
        return -1;
    }
};`
    }
  },
  {
    id: 'challenge-rotation',
    name: 'Cyclic Matrix Rotation',
    difficulty: 'Hard',
    points: 500,
    category: 'Data Structures',
    timeLimit: 180,
    description: `You are given a 2D matrix of dimensions \`m x n\` and an integer \`k\`. You need to rotate the matrix cyclically anti-clockwise by \`k\` steps.

The rotation should occur layer-by-layer starting from the outermost boundary layer and shifting inward recursively.`,
    constraints: [
      '2 <= m, n <= 50',
      '1 <= k <= 10^9',
      'min(m, n) % 2 == 0'
    ],
    examples: [
      {
        id: 1,
        input: `matrix = [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,16]], k = 1`,
        output: `[[2,3,4,8],[1,6,7,12],[5,10,11,16],[9,13,14,15]]`,
        explanation: 'Outer layer is shifted anti-clockwise by 1 step. Inner layer [6,7,10,11] remains locked or rotated accordingly.'
      }
    ],
    testCases: [
      {
        input: {
          matrix: [[1, 2], [3, 4]],
          k: 1
        },
        expected: [[2, 4], [1, 3]],
        isPublic: true
      }
    ],
    templateCode: {
      javascript: `function rotateMatrixCyclic(matrix, k) {
  // Rotate the 2D matrix layer by layer anti-clockwise k times
  return matrix;
}`,
      python: `def rotate_matrix_cyclic(matrix, k):
    # Optimize cyclic rotations before shifts
    return matrix`,
      rust: `pub fn rotate_matrix_cyclic(matrix: Vec<Vec<i32>>, k: i32) -> Vec<Vec<i32>> {
    matrix
}`,
      cpp: `#include <vector>

class MatrixRotator {
public:
    std::vector<std::vector<int>> rotateMatrixCyclic(std::vector<std::vector<int>>& matrix, int k) {
        return matrix;
    }
};`
    }
  }
];
