import sys
sys.setrecursionlimit(10**7)

def read_ints():
    parts = sys.stdin.readline().strip().split()
    if not parts:
        return None
    return list(map(int, parts))

def solve():
    nm = read_ints()
    if nm is None:
        return
    N, M = nm

    grid = []
    for _ in range(N):
        row = sys.stdin.readline().strip().split()
        # If the row tokens are single characters without spaces, adjust:
        if len(row) == 1 and len(row[0]) == M:
            row = list(row[0])
        if len(row) != M:
            # fallback: maybe line has no spaces:
            row = list(''.join(row))
        if len(row) != M:
            print("0")  # or error
            return
        grid.append(row)

    # Example: We will count “wraps” = locations where cable passes under rod (rod above cable)
    # Rule: Overlap cell marked 'R' means rod above cable; cell marked 'C' may mean cable above rod or just cable.
    wraps = 0

    # For each cell with 'R', check if it's a crossing: i.e., at that position, is cable crossing?  
    # How to check if cable crosses that cell? We check if from that cell there is exactly two cable neighbours (i.e., the cable passes through).
    dirs = [(1,0),(-1,0),(0,1),(0,-1)]
    for i in range(N):
        for j in range(M):
            if grid[i][j] == 'R':
                # Check cable adjacency
                cable_neighbours = 0
                for di,dj in dirs:
                    ni, nj = i+di, j+dj
                    if 0 <= ni < N and 0 <= nj < M and grid[ni][nj] == 'C':
                        cable_neighbours += 1
                if cable_neighbours >= 2:
                    # This 'R' likely represents a rod-above-cable crossing
                    wraps += 1

    print(wraps)

if __name__ == "__main__":
    solve()
