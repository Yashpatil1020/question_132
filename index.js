var zigzagLevelOrder = function(root) {
    let ans=[];
    if(root===null){
        return ans;
    }
    let queue=[];
    queue.push(root);
    let flag=true;
    while(queue.length>0){
        let size=queue.length;
        let level=[];
        for(let i=0; i<size; i++){
            let node= queue.shift();
            if(flag){
                level.push(node.val);
            } else{
                level.unshift(node.val);
            }
            if(node.left!==null){
                queue.push(node.left);
            }
            if(node.right!==null){
                queue.push(node.right);
            }
        }
        ans.push(level);
        flag = !flag;
    }
    return ans;
};