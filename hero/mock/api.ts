import { defineMock } from 'umi';
import herolist from './herolist.json';
import item from './item.json';
import summoner from './summoner.json';

export default defineMock({
    'GET /api/herolist.json': herolist,

    'POST /api/herodetails.json': (req, res) => {
        const ename = Number(req.body.ename);
        const hero = herolist.find((item) => item.ename === ename);

        if (!hero) {
            res.status(404).json({ message: '英雄不存在' });
        }

        res.status(200).json(hero);
    },

    'GET /api/item.json': item,
    'GET /api/summoner.json': summoner,
});