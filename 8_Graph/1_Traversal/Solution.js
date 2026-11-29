class Graph {
  constructor() {
    this.adjacencyList = new Map();
  }

  addVertex(vertex) {
    if (!this.adjacencyList.has(vertex)) {
      this.adjacencyList.set(vertex, new Set());
    }
  }

  addEdge(v1, v2, directed = false) {
    this.addVertex(v1);
    this.addVertex(v2);
    this.adjacencyList.get(v1).add(v2);

    if (!directed) {
      this.adjacencyList.get(v2).add(v1);
    }
  }

  // BFS (Breadth First Search) - O(V + E)
  bfs(start) {
    if (!this.adjacencyList.has(start)) return [];

    const visited = new Set([start]);
    const queue = [start];
    const result = [];
    let head = 0;

    while (head < queue.length) {
      const vertex = queue[head++];
      result.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }
    return result;
  }

  // DFS (Depth First Search) - Recursive - O(V + E)
  dfsRecursive(start, visited = new Set(), result = []) {
    if (!this.adjacencyList.has(start)) return result;

    visited.add(start);
    result.push(start);

    for (const neighbor of this.adjacencyList.get(start)) {
      if (!visited.has(neighbor)) {
        this.dfsRecursive(neighbor, visited, result);
      }
    }
    return result;
  }

  // DFS - Iterative - O(V + E)
  dfsIterative(start) {
    if (!this.adjacencyList.has(start)) return [];

    const visited = new Set([start]);
    const stack = [start];
    const result = [];

    while (stack.length > 0) {
      const vertex = stack.pop();
      result.push(vertex);

      for (const neighbor of this.adjacencyList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          stack.push(neighbor);
        }
      }
    }
    return result;
  }
}
