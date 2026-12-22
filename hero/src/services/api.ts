import request from '@/utils/request';

export interface HeroQuery {
    ename: number;
}

export function queryHeroList() {
    return request<any[]>('/api/herolist.json');
}

export function getHeroDetails(params: HeroQuery) {
    return request<any>('/api/herodetails.json', {
        method: 'POST',
        body: params,
    });
}

export function queryItem() {
    return request<any[]>('/api/item.json');
}

export function querySummoner() {
    return request<any[]>('/api/summoner.json');
}