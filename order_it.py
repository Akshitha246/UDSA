from collection import deque
def operation(s,o):
 n=len(s)
 t=tuple(o)
 s=tuple(s)
 if s==t:
  return 0
 q=deque([(s,0)])
 v={s}
 while q:
  c,st=queue.popleft()
  for i in range(n):
   for j in range(i,n):
    se=c[i:j+1]
    r=c[:i]+c[j+1:
    for k in range(len(r)+1):
     ns=r[:k]+se+r[k:]
     if ns==t:
      return st+1
     if ns not in v:
      v.add(ns)
      queue.append((ns,st+1))
 return -1

if __name__=="__main__":
 n=int(input().strip())
 assert input().strip()=="shuffled"
 shuffled=[input().strip() for _ in range(n)]
 assert input().strip =="original"
 original=[input().strip() for _ in range(n)]
 print(operation(stuffled,original)   