import { defineMock } from 'umi';
import herolist from './herolist.json';

export default defineMock({
    'POST /api/herolist.json': (req, res) => {
        const ename = Number(req.body.ename);
        const hero = herolist.find((item) => item.ename === ename);

        if (!hero) {
            res.status(404).json({ message: '英雄不存在' });
        }

        res.status(200).json(hero);
    }
});