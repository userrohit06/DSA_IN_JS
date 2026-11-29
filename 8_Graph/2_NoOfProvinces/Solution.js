class Solution {
  adjacencyMatrixToList(matrix = []) {
    const adjList = Array.from({ length: matrix.length }, () => []);

    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j < matrix.length; j++) {
        if (matrix[i][j] === 1 && i !== j) {
          adjList[i].push(j);
        }
      }
    }

    return adjList;
  }

  dfs(vertex, adjList, visited) {
    visited[vertex] = true;

    for (let neighbor of adjList[vertex]) {
      if (!visited[neighbor]) {
        this.dfs(neighbor, adjList, visited);
      }
    }
  }

  numProvinces(adj) {
    const adjList = this.adjacencyMatrixToList(adj);
    const visited = new Array(adjList.length).fill(false);

    let provinces = 0;

    for (let i = 0; i < adjList.length; i++) {
      if (!visited[i]) {
        provinces++;
        this.dfs(i, adjList, visited);
      }
    }

    return provinces;
  }
}
