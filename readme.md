Windows PowerShell
Copyright (C) Microsoft Corporation. All rights reserved.

Install the latest PowerShell for new features and improvements! https://aka.ms/PSWindows

PS C:\Users\desktop> docker run -d -p 8080:80 nginx
Unable to find image 'nginx:latest' locally
latest: Pulling from library/nginx
eaf8753feae0: Pull complete
500799c30424: Pull complete
10b68cfefee1: Pull complete
57f0dd1befe2: Pull complete
119d43eec815: Pull complete
700146c8ad64: Pull complete
d989100b8a84: Pull complete
e2dd2dbe6277: Download complete
785250c9bf9e: Download complete
Digest: sha256:c881927c4077710ac4b1da63b83aa163937fb47457950c267d92f7e4dedf4aec
Status: Downloaded newer image for nginx:latest
9e465b1925ac67154980a0a1ade07000c507f83818892116d20cc6809ba5c941
PS C:\Users\desktop> docker run -d --name redis-stack -p 6379:6379 -p 8001:8001 redis/redis-stack:latest
Unable to find image 'redis/redis-stack:latest' locally
latest: Pulling from redis/redis-stack
c2e320d41856: Pull complete
8259dfe192da: Pull complete
5aeac081ab04: Pull complete
273bca046af3: Pull complete
44190ad1f55f: Pull complete
4f4fb700ef54: Pull complete
e02e663fe7b5: Pull complete
a2d56dac7fbe: Pull complete
2c0937dd2c62: Pull complete
4d8c94c7ecbd: Pull complete
59fbe10511c3: Pull complete
af6eca94c810: Pull complete
ef746faa6c83: Pull complete
6acd66da55e4: Pull complete
6f586d774aa5: Pull complete
53acfac450a4: Pull complete
Digest: sha256:5d5154123426693540ea6c1d9e638eae2bf2024879c839db6fcfdd7717e817c7
Status: Downloaded newer image for redis/redis-stack:latest
54812a3d8e4f5b6215612b88368dc8ffcf6369ee4753a93de14b97f1e0b28e1d
PS C:\Users\desktop> docker ps
CONTAINER ID   IMAGE                      COMMAND                  CREATED        STATUS        PORTS                                                                                      NAMES
54812a3d8e4f   redis/redis-stack:latest   "/entrypoint.sh"         10 hours ago   Up 10 hours   0.0.0.0:6379->6379/tcp, [::]:6379->6379/tcp, 0.0.0.0:8001->8001/tcp, [::]:8001->8001/tcp   redis-stack
9e465b1925ac   nginx                      "/docker-entrypoint.…"   10 hours ago   Up 10 hours   0.0.0.0:8080->80/tcp, [::]:8080->80/tcp                                                    inspiring_saha
PS C:\Users\desktop> docker exec -it 54812a3d8e4f bash
root@54812a3d8e4f:/# redis-cli ping
PONG
root@54812a3d8e4f:/# redis-cli
127.0.0.1:6379> ping
PONG
127.0.0.1:6379> pong
(error) ERR unknown command 'pong', with args beginning with:
127.0.0.1:6379> ping
PONG
127.0.0.1:6379> set name kishan
OK
127.0.0.1:6379> get name
"kishan"
127.0.0.1:6379> get name
"kishan kumar"
127.0.0.1:6379> set user:1 Kishan
OK
127.0.0.1:6379> set user:2 John
OK
127.0.0.1:6379> set user:3 Abhraham
OK
127.0.0.1:6379> set msg:1 hey
OK
127.0.0.1:6379> set msg:2 hello
OK
127.0.0.1:6379> set msg:2 how _are you nx
(error) ERR syntax error
127.0.0.1:6379> set msg:2 how_are_you nx
(nil)
127.0.0.1:6379> set msg:3 how_are_you
OK
127.0.0.1:6379> set msg:4 i_am good nx
(error) ERR syntax error
127.0.0.1:6379> set msg:4 i_am_good nx
OK
127.0.0.1:6379> set msg:4 thanks_for_asking
OK
127.0.0.1:6379> set msg:4 thank_you_too nx
(nil)
127.0.0.1:6379> mget msg:2 user:3
1) "hello"
2) "Abhraham"
127.0.0.1:6379> mget msg:2 user:3 user:5
1) "hello"
2) "Abhraham"
3) (nil)
127.0.0.1:6379> mset user:4 Rahman msg:5 hello all my lovely friends
OK
127.0.0.1:6379> set count 0
OK
127.0.0.1:6379> incr count
(integer) 1
127.0.0.1:6379> get count
"1"
127.0.0.1:6379> incr count
(integer) 2
127.0.0.1:6379> get count
"2"
127.0.0.1:6379> incrby count 10
(integer) 12
127.0.0.1:6379> get count
"12"
127.0.0.1:6379> get msg:6
"Hey from NodeJS"
127.0.0.1:6379> lpush messages hey
(integer) 1
127.0.0.1:6379> lpush messages hello
(integer) 2
127.0.0.1:6379> rpush messages Bye
(integer) 3
127.0.0.1:6379> lpop messages
"hello"
127.0.0.1:6379> pop messages
(error) ERR unknown command 'pop', with args beginning with: 'messages'
127.0.0.1:6379> rpop messages
"Bye"
127.0.0.1:6379> rpop messages
"hey"
127.0.0.1:6379> rpop messagez
(nil)
127.0.0.1:6379> llen messages
(integer) 0
127.0.0.1:6379> lpush messages 1
(integer) 1
127.0.0.1:6379> lpush messages 2
(integer) 2
127.0.0.1:6379> lpush messages 3
(integer) 3
127.0.0.1:6379> lpush messages 4
(integer) 4
127.0.0.1:6379> llen messages
(integer) 4
127.0.0.1:6379> blpop messages 10
1) "messages"
2) "4"
127.0.0.1:6379> blpop messages 10
1) "messages"
2) "3"
127.0.0.1:6379> blpop messages 10
1) "messages"
2) "2"
127.0.0.1:6379> blpop messages 10
1) "messages"
2) "1"
127.0.0.1:6379> blpop messages 10
(nil)
(10.01s)
127.0.0.1:6379> blop messages 20
(error) ERR unknown command 'blop', with args beginning with: 'messages' '20'
127.0.0.1:6379> blpop messages 20
1) "messages"
2) "1"
127.0.0.1:6379> blpop messages 20
1) "messages"
2) "2"
(9.84s)
127.0.0.1:6379> lpush messages helllllllllllllllllo Alll
(integer) 2
127.0.0.1:6379> get messages
(error) WRONGTYPE Operation against a key holding the wrong kind of value
127.0.0.1:6379> lrange messages 0 -1
1) "helllllllllllllllllo"
127.0.0.1:6379> lpush messages hey
(integer) 2
127.0.0.1:6379> lpush messages hiii
(integer) 3
127.0.0.1:6379> lpush messages love
(integer) 4
127.0.0.1:6379> lpush messages u too
(integer) 6
127.0.0.1:6379> lrange messages 0 -1
1) "too"
2) "u"
3) "love"
4) "hiii"
5) "hey"
6) "helllllllllllllllllo"
127.0.0.1:6379> lrange messages 2 3
1) "love"
2) "hiii"
127.0.0.1:6379> del messages 2 3
(integer) 1
127.0.0.1:6379> lrange messages 0 -1
(empty array)
127.0.0.1:6379> keys user:*
1) "user:2"
2) "user:1"
3) "user:4"
4) "user:3"
127.0.0.1:6379> keys msg:*
1) "msg:1"
2) "msg:6"
3) "msg:2"
4) "msg:5"
5) "msg:4"
6) "msg:3"
127.0.0.1:6379> sadd 0
(error) ERR wrong number of arguments for 'sadd' command
127.0.0.1:6379> sadd ip 0
(integer) 1
127.0.0.1:6379> sadd ip 1
(integer) 1
127.0.0.1:6379> sadd ip 2
(integer) 1
127.0.0.1:6379> sadd ip 3
(integer) 1
127.0.0.1:6379> sadd ip 3
(integer) 0
127.0.0.1:6379> sadd ip 4
(integer) 1
127.0.0.1:6379> srem ip 3
(integer) 1
127.0.0.1:6379> sismember ip 4
(integer) 1
127.0.0.1:6379> sismember ip 3
(integer) 0
127.0.0.1:6379> scard ip
(integer) 4
127.0.0.1:6379> hset bike:1 model apache brand luxirous price 200000
(integer) 3
127.0.0.1:6379> zadd score 1 Kishan
(integer) 1
127.0.0.1:6379> zadd score 2 Rahim
(integer) 1
127.0.0.1:6379> zadd score 3 Kishan
(integer) 0
127.0.0.1:6379> zadd score 4 Rahman
(integer) 1
127.0.0.1:6379> zrange score 0 -1
1) "Rahim"
2) "Kishan"
3) "Rahman"
127.0.0.1:6379> zrevrange score 0 -1
1) "Rahman"
2) "Kishan"
3) "Rahim"
127.0.0.1:6379> zrank score kishan
(nil)
127.0.0.1:6379> zrank score Kishan
(integer) 1
127.0.0.1:6379> zrank score Rahman
(integer) 2
127.0.0.1:6379> zrank score Rahim
(integer) 0
127.0.0.1:6379> XADD temparatures:us-ny:10007 * temp_f 87.2 pressure 29.69 humidity 4
"1769708786198-0"
127.0.0.1:6379> XADD temparatures:us-ny:10007 * temp_f 87.2 pressure 30.39 humidity 5
"1769709330406-0"
127.0.0.1:6379> XADD temparatures:us-ny:10007 * temp_f 97.78 pressure 89.37 humidity 6
"1769709417127-0"
127.0.0.1:6379> XADD temparatures:us-ny:10007 * temp_f 47.44 pressure 79.38 humidity 7
"1769709490625-0"
127.0.0.1:6379>