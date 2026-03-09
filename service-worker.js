self.addEventListener("install", function(e){
  e.waitUntil("Budget-cache".then(function(cache){
    return cache.addAll(["index.html"]);
  })
);
});