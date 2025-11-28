import { View, Text } from 'react-native'
import React from 'react'
import { Formatter } from '../../../config/helpers/formatter';
import { Cast } from '../../../core/entities/cast.entity';
import { FlatList } from 'react-native-gesture-handler';
import { CastActors } from '../cast/CastActors';

interface Props {
    description: string;
    rating: number;
    genres: string[];
    budget: number;
    cast: Cast[]
}


export default function MovieDetails({ description, rating, genres, budget, cast }: Props) {




    return (
        <>
            <View style={{ marginHorizontal: 20 }}>
                <View style={{ flexDirection: 'row' }}>
                    <Text>{ rating }</Text>

                    <Text style={{ marginLeft: 5 }}>
                        - { genres.join(', ') }
                    </Text>
                </View>
                <Text style={{ fontSize: 23, marginTop: 10, fontWeight: 'bold' }}>
                    Historia:
                </Text>
                <Text style={{fontSize: 16 }}>{ description }</Text>

                <Text style={{ fontSize: 23, marginTop: 10, fontWeight: 'bold' }}>
                    Presupuesto:
                </Text>
                <Text style={{fontSize: 16 }}>{ Formatter.currency(budget) }</Text>

                </View>
                
                <View style={{ marginTop: 10, marginBottom: 50 }}>
                    <Text style={{
                        fontSize: 23,
                        marginVertical: 10,
                        fontWeight: 'bold',
                        marginHorizontal: 20
                    }}>
                        Actores
                    </Text>

                    <FlatList
                        data={cast}
                        keyExtractor={ (item) => item.id.toString() }
                        horizontal
                        renderItem={ ({item}) => (<CastActors actor={ item } />) }
                    />


                </View>


        
        </>
    )
}