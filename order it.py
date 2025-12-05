from collections import deque

def read_nonempty_line():
    
    while True:
        try:
            s = input()
        except EOFError:
            return ""
        if s is None:
            return ""
        if s.strip() != "":
            return s.strip()

def read_n_lines_allow_empty(n):
    # Read exactly n lines; allow lines that may be empty strings (instructions can include spaces).
    lines = []
    while len(lines) < n:
        try:
            s = input()
        except EOFError:
            s = ""
        # do not skip blank instruction lines here; treat them as valid instruction text (but .rstrip() to remove trailing newline)
        # if user accidentally has extra blank lines before the block, we try to be forgiving earlier in the flow.
        # For safety, if s is None, treat as empty string
        if s is None:
            s = ""
        lines.append(s.rstrip("\n"))
    return lines

def all_moves(state):
    # yield all states that result from cutting a contiguous segment and reinserting it elsewhere
    n = len(state)
    for i in range(n):
        for j in range(i, n):
            segment = state[i:j+1]
            rest = state[:i] + state[j+1:]
            # insert at any position in rest (0..len(rest))
            for k in range(len(rest)+1):
                # skip no-op: reinserting at the original position
                if k == i:
                    continue
                new_state = rest[:k] + segment + rest[k:]
                yield new_state

def bidirectional_bfs(start, target):
    if start == target:
        return 0

    n = len(start)

    q1 = deque([start])
    q2 = deque([target])
    d1 = {start: 0}
    d2 = {target: 0}

    # expand smaller frontier each step
    while q1 and q2:
        # choose side to expand
        if len(q1) <= len(q2):
            steps = expand_frontier(q1, d1, d2)
        else:
            steps = expand_frontier(q2, d2, d1)
        if steps is not None:
            return steps
    return -1  # should not happen for valid inputs

def expand_frontier(queue, dist_this, dist_other):
    # Expand one layer from queue
    for _ in range(len(queue)):
        cur = queue.popleft()
        curd = dist_this[cur]
        # generate moves
        n = len(cur)
        for i in range(n):
            for j in range(i, n):
                segment = cur[i:j+1]
                rest = cur[:i] + cur[j+1:]
                for k in range(len(rest)+1):
                    if k == i:
                        continue
                    new_state = rest[:k] + segment + rest[k:]
                    if new_state in dist_this:
                        continue
                    # if found in other side, done
                    if new_state in dist_other:
                        return curd + 1 + dist_other[new_state]
                    dist_this[new_state] = curd + 1
                    queue.append(new_state)
    return None

# ---------- Main ----------
if __name__ == "__main__":
    # Read first non-empty line as integer N
    # This handles accidental leading blank lines in input
    while True:
        first = ""
        try:
            first = input()
        except EOFError:
            break
        if first is None:
            first = ""
        if first.strip() == "":
            continue
        else:
            try:
                N = int(first.strip())
            except ValueError:
                # If the first non-empty line isn't an int, try again (be forgiving)
                continue
            break

    # read until we find the word 'shuffled' (case-insensitive)
    while True:
        line = read_nonempty_line()
        if line == "":
            break
        if line.strip().lower() == "shuffled":
            break

    shuffled = []
    # read exactly N instruction lines (allow empty instruction lines)
    for _ in range(N):
        try:
            s = input()
        except EOFError:
            s = ""
        if s is None:
            s = ""
        shuffled.append(s.rstrip("\n"))

    # read until we find the word 'original'
    while True:
        line = read_nonempty_line()
        if line == "":
            break
        if line.strip().lower() == "original":
            break

    original = []
    for _ in range(N):
        try:
            s = input()
        except EOFError:
            s = ""
        if s is None:
            s = ""
        original.append(s.rstrip("\n"))

    start = tuple(shuffled)
    target = tuple(original)

    result = bidirectional_bfs(start, target)
    print(result)
