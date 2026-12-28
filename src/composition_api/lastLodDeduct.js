export function lastLodDeduct(timeData, courseSeq) {
    let timeArr = [];
    let lastTime = null;

    if(!timeData) return 0;

    if (Array.from(timeData).length > 0) {
        timeData.forEach(dateObj => {
            if (courseSeq === dateObj.lesson) { // 取出相同選課序之紀錄
                let vDate = dateObj.cost_date;
                let vTime = dateObj.cost_time;
                let vSubPoint = dateObj.cost;
                let dateTime = null;
                let time = null;
                if (parseInt(vSubPoint)) { // 只取有扣點的紀錄
                    dateTime = vDate + " " + vTime;
                    time = new Date(dateTime).getTime();
                    timeArr.push(time);
                }
            }
        });
        timeArr.sort(); // 氣泡排序

        if (timeArr.length) // 有扣點紀錄
            lastTime = timeArr[timeArr.length - 1]; // 取最後一個
        else lastTime = 0;

    } else {
        if (courseSeq === timeData.lesson) { // 取出相同選課序之紀錄
            let dateTime = timeData.VDate + " " + timeData.VTime
            lastTime = new Date(dateTime).getTime();
        }else lastTime = 0;
    }

    return lastTime;
}