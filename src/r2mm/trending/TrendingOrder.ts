import Game from '../../model/game/Game';
import { transformPackageUrl } from '../../providers/cdn/PackageUrlTransformer';
import { isStringArray } from '../../utils/ArrayUtils';
import { getAxiosWithTimeouts } from '../../utils/HttpUtils';

export interface TrendingOrder {
    trending: string[];
    newAndTrending: string[];
}

const REMOTE_TRENDING_ORDER_URL = 'https://thunderstore.io/api/experimental/trending/order';
const LOCAL_TRENDING_ORDER_URL = 'http://thunderstore.localhost/api/experimental/trending/order';

async function isLocalTrendingOrderReachable(url: string): Promise<boolean> {
    try {
        const res = await fetch(url);
        return res.ok;
    } catch {
        return false;
    }
}

async function resolveTrendingOrderUrl(game: Game): Promise<string> {
    const localUrl = `${LOCAL_TRENDING_ORDER_URL}/${game.thunderstoreIdentifier}/`;

    if (import.meta.env.MODE === 'development' && await isLocalTrendingOrderReachable(localUrl)) {
        return localUrl;
    }
    return transformPackageUrl(`${REMOTE_TRENDING_ORDER_URL}/${game.thunderstoreIdentifier}/`);
}

export async function fetchCommunityTrendingOrder(game: Game): Promise<TrendingOrder> {
    const url = await resolveTrendingOrderUrl(game);
    const response = await getAxiosWithTimeouts().get(url);
    const trending = response.data?.['trending'];
    const newAndTrending = response.data?.['new-and-trending'];

    if (!isStringArray(trending) || !isStringArray(newAndTrending)) {
        throw new Error(`Received invalid trending order for [${game.displayName}] from URL [${url}]`);
    }

    return {trending, newAndTrending};
}
